use serde::Serialize;
use std::{io::Read, time::Duration};

#[derive(Debug, Serialize, PartialEq)]
#[serde(rename_all = "camelCase")]
pub struct NowPlaying { title: String, credit: Option<String> }

enum MetadataSource {
    YourClassicalIcy(&'static str),
    FipJson(u16),
    StandardIcy(&'static str),
}

fn metadata_source(station: &str) -> Option<MetadataSource> {
    match station {
        "ycradio" => Some(MetadataSource::YourClassicalIcy("https://ycradio.stream.publicradio.org/ycradio.aac")),
        "peacefulpiano" => Some(MetadataSource::YourClassicalIcy("https://peacefulpiano.stream.publicradio.org/peacefulpiano.aac")),
        "chambermusic" => Some(MetadataSource::YourClassicalIcy("https://chambermusic.stream.publicradio.org/chambermusic.aac")),
        "relax" => Some(MetadataSource::YourClassicalIcy("https://relax.stream.publicradio.org/relax.aac")),
        "fipjazz" => Some(MetadataSource::FipJson(65)),
        "swissjazz" => Some(MetadataSource::StandardIcy("https://stream.srg-ssr.ch/srgssr/rsj/aac/192")),
        "groovesalad" => Some(MetadataSource::StandardIcy("https://ice1.somafm.com/groovesalad-128-aac")),
        "dronezone" => Some(MetadataSource::StandardIcy("https://ice1.somafm.com/dronezone-128-aac")),
        "secretagent" => Some(MetadataSource::StandardIcy("https://ice1.somafm.com/secretagent-128-aac")),
        "rpmain" => Some(MetadataSource::StandardIcy("https://stream.radioparadise.com/aac-320")),
        "rpmellow" => Some(MetadataSource::StandardIcy("https://stream.radioparadise.com/mellow-320")),
        "rpworld" => Some(MetadataSource::StandardIcy("https://stream.radioparadise.com/world-etc-320")),
        _ => None,
    }
}

fn extract_stream_title(block: &[u8]) -> Option<String> {
    let text = std::str::from_utf8(block).ok()?.trim_end_matches('\0');
    let start = text.find("StreamTitle='")? + "StreamTitle='".len();
    let rest = &text[start..];
    let end = rest.find("';StreamUrl=").or_else(|| rest.rfind("';"))?;
    let raw = rest[..end].trim();
    if raw.is_empty() || raw.chars().any(char::is_control) { return None; }
    Some(raw.to_string())
}

fn clamp_now_playing(title: &str, credit: Option<&str>) -> Option<NowPlaying> {
    let title = title.trim();
    if title.is_empty() { return None; }
    Some(NowPlaying {
        title: title.chars().take(300).collect(),
        credit: credit.map(str::trim).filter(|s| !s.is_empty()).map(|s| s.chars().take(400).collect()),
    })
}

fn parse_metadata(block: &[u8], station: &str) -> Option<NowPlaying> {
    let raw = extract_stream_title(block)?;
    // YourClassical's quoted format separates the work from supplied credits.
    // The general channel also sends Work-Composer. Only split an unambiguous
    // single separator and a name-like credit; multiple hyphens remain intact.
    if let Some(quoted) = raw.strip_prefix('"') {
        if let Some((title, credit)) = quoted.split_once("\" - ") {
            return clamp_now_playing(title, Some(credit.trim().trim_end_matches('-')));
        }
        return clamp_now_playing(&raw, None);
    }
    if station == "ycradio" && raw.matches('-').count() == 1 {
        let (title, credit) = raw.split_once('-')?;
        let credit = credit.trim();
        if !title.trim().is_empty() && credit.split_whitespace().count() >= 2
            && credit.chars().all(|c| c.is_alphabetic() || c.is_whitespace() || ".'’".contains(c)) {
            return clamp_now_playing(title, Some(credit));
        }
    }
    clamp_now_playing(&raw, None)
}

fn parse_icy_artist_title(block: &[u8]) -> Option<NowPlaying> {
    let raw = extract_stream_title(block)?;
    if let Some((artist, title)) = raw.split_once(" - ") {
        let (artist, title) = (artist.trim(), title.trim());
        if !artist.is_empty() && !title.is_empty() {
            return clamp_now_playing(title, Some(artist));
        }
    }
    clamp_now_playing(&raw, None)
}

fn parse_fip_json(body: &str) -> Option<NowPlaying> {
    let value: serde_json::Value = serde_json::from_str(body).ok()?;
    let level = value.get("levels")?.as_array()?.last()?;
    let pos = level.get("position")?.as_u64()? as usize;
    let step_id = level.get("items")?.as_array()?.get(pos)?.as_str()?;
    let step = value.get("steps")?.get(step_id)?;
    let title = step.get("title")?.as_str()?.trim();
    if title.is_empty() || title.chars().any(char::is_control) { return None; }
    let credit = step.get("authors").and_then(|v| v.as_str()).map(str::trim).filter(|s| !s.is_empty() && !s.chars().any(char::is_control));
    clamp_now_playing(title, credit)
}

fn probe_icy(url: &str, parser: impl Fn(&[u8]) -> Option<NowPlaying>) -> Result<Option<NowPlaying>, String> {
    let client = reqwest::blocking::Client::builder()
        .http1_only().user_agent("Bee/0.1 radio metadata")
        .connect_timeout(Duration::from_secs(4)).timeout(Duration::from_secs(10))
        .redirect(reqwest::redirect::Policy::limited(3)).build().map_err(|e| e.to_string())?;
    let mut response = client.get(url)
        .header("Icy-MetaData", "1").send().and_then(|r| r.error_for_status()).map_err(|e| e.to_string())?;
    let Some(interval) = response.headers().get("icy-metaint").and_then(|h| h.to_str().ok()).and_then(|h| h.parse::<usize>().ok()).filter(|n| (1..=65536).contains(n)) else { return Ok(None); };
    let mut audio = vec![0; interval];
    let mut consumed = 0;
    // A short bounded probe, never a second persistent audio connection.
    while consumed + interval + 1 <= 131072 {
        response.read_exact(&mut audio).map_err(|e| e.to_string())?;
        let mut size = [0]; response.read_exact(&mut size).map_err(|e| e.to_string())?;
        let mut block = vec![0; size[0] as usize * 16];
        response.read_exact(&mut block).map_err(|e| e.to_string())?;
        consumed += interval + 1 + block.len();
        if !block.is_empty() {
            return Ok(parser(&block));
        }
    }
    Ok(None)
}

fn fetch_fip_metadata(station_id: u16) -> Result<Option<NowPlaying>, String> {
    let client = reqwest::blocking::Client::builder()
        .user_agent("Bee/0.1 radio metadata")
        .connect_timeout(Duration::from_secs(4)).timeout(Duration::from_secs(10))
        .build().map_err(|e| e.to_string())?;
    let body = client.get(format!("https://api.radiofrance.fr/livemeta/pull/{station_id}"))
        .send().and_then(|r| r.error_for_status()).map_err(|e| e.to_string())?
        .text().map_err(|e| e.to_string())?;
    Ok(parse_fip_json(&body))
}

#[tauri::command]
pub async fn radio_now_playing(station: String) -> Result<Option<NowPlaying>, String> {
    let Some(source) = metadata_source(&station) else {
        return Err("Unknown radio station".into());
    };
    tauri::async_runtime::spawn_blocking(move || match source {
        MetadataSource::YourClassicalIcy(url) => probe_icy(url, |block| parse_metadata(block, &station)),
        MetadataSource::StandardIcy(url) => probe_icy(url, parse_icy_artist_title),
        MetadataSource::FipJson(id) => fetch_fip_metadata(id),
    }).await.map_err(|e| e.to_string())?
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    #[ignore = "requires live radio network"]
    fn live_metadata_probe() {
        let mut found = 0;
        for station in ["ycradio", "peacefulpiano", "chambermusic", "relax", "fipjazz", "groovesalad"] {
            let value = tauri::async_runtime::block_on(radio_now_playing(station.into())).unwrap();
            println!("{station}: {value:?}");
            if value.is_some() { found += 1; }
        }
        assert!(found > 0, "no channel supplied metadata in this live sample");
    }
    #[test]
    fn quoted_work_and_credits() {
        let song = parse_metadata(b"StreamTitle='\"Oboe Concerto No. 2: 2nd movement\" - Ludwig Lebrun - Potsdam Chamber Academy';StreamUrl='id.mp3';\0", "peacefulpiano").unwrap();
        assert_eq!(song.title, "Oboe Concerto No. 2: 2nd movement");
        assert_eq!(song.credit.as_deref(), Some("Ludwig Lebrun - Potsdam Chamber Academy"));
        assert_eq!(parse_metadata(b"StreamTitle='\"Energy Flow\" - Ryuichi Sakamoto -';", "peacefulpiano").unwrap().credit.as_deref(), Some("Ryuichi Sakamoto"));
    }
    #[test]
    fn ambiguous_and_missing_metadata() {
        let general = parse_metadata(b"StreamTitle='The River-Virgil Thomson';StreamUrl='';", "ycradio").unwrap();
        assert_eq!(general.title, "The River");
        assert_eq!(general.credit.as_deref(), Some("Virgil Thomson"));
        assert_eq!(parse_metadata(b"StreamTitle='Symphony No. 3-Camille Saint-Saens';", "ycradio").unwrap().title, "Symphony No. 3-Camille Saint-Saens");
        assert_eq!(parse_metadata(b"StreamTitle='The River-Virgil Thomson';", "relax").unwrap().title, "The River-Virgil Thomson");
        assert!(parse_metadata(b"StreamTitle='';", "peacefulpiano").is_none());
        assert!(parse_metadata(b"StreamUrl='recording.mp3';", "peacefulpiano").is_none());
        assert!(parse_metadata(b"StreamTitle='bad\ntext';", "peacefulpiano").is_none());
        assert_eq!(parse_metadata(b"StreamTitle='\"L'amour\" - Composer -';", "peacefulpiano").unwrap().title, "L'amour");
    }
    #[test]
    fn standard_icy_artist_and_title() {
        let soma = parse_icy_artist_title(b"StreamTitle='Robert Rich - Hayagriva';StreamUrl='https://somafm.com/logos/512/dronezone512.png';\0").unwrap();
        assert_eq!(soma.title, "Hayagriva");
        assert_eq!(soma.credit.as_deref(), Some("Robert Rich"));
        let rp = parse_icy_artist_title(b"StreamTitle='Rickie Lee Jones - Running From Mercy';StreamUrl='http://img.radioparadise.com/covers/l/11441.jpg';").unwrap();
        assert_eq!(rp.title, "Running From Mercy");
        assert_eq!(rp.credit.as_deref(), Some("Rickie Lee Jones"));
        let raw_only = parse_icy_artist_title(b"StreamTitle='Station Break';").unwrap();
        assert_eq!(raw_only.title, "Station Break");
        assert_eq!(raw_only.credit, None);
    }
    #[test]
    fn fip_json_metadata() {
        let payload = r#"{
            "levels": [{"uid": "song", "position": 1, "items": ["a", "b"]}],
            "steps": {
                "a": {"title": "Old Track", "authors": "Old Artist"},
                "b": {"title": "Soul Station", "authors": "Hank Mobley"}
            }
        }"#;
        let parsed = parse_fip_json(payload).unwrap();
        assert_eq!(parsed.title, "Soul Station");
        assert_eq!(parsed.credit.as_deref(), Some("Hank Mobley"));
        assert!(parse_fip_json(r#"{"levels": [], "steps": {}}"#).is_none());
    }
}
