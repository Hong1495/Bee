export type RadioGenre = 'classical' | 'jazz' | 'ambient' | 'eclectic';

export const radioGenres = [
  { id: 'classical', label: '古典' },
  { id: 'jazz', label: '爵士' },
  { id: 'ambient', label: '氛围' },
  { id: 'eclectic', label: '杂食' },
] as const satisfies readonly { id: RadioGenre; label: string }[];

// Curated public and listener-supported HTTPS AAC radio streams.
// Keep endpoints separate from playback.
export const radioStations = [
  { id: 'ycradio', genre: 'classical' as RadioGenre, name: 'YourClassical Radio', label: '综合古典', source: 'YourClassical · American Public Media', description: '交响、协奏与经典作品，全天相伴。', url: 'https://ycradio.stream.publicradio.org/ycradio.aac' },
  { id: 'peacefulpiano', genre: 'classical' as RadioGenre, name: 'Peaceful Piano', label: '宁静钢琴', source: 'YourClassical · American Public Media', description: '让琴键之间的留白，陪你慢下来。', url: 'https://peacefulpiano.stream.publicradio.org/peacefulpiano.aac' },
  { id: 'chambermusic', genre: 'classical' as RadioGenre, name: 'Chamber Music', label: '室内乐', source: 'YourClassical · American Public Media', description: '聆听弦乐与管乐之间亲密的对话。', url: 'https://chambermusic.stream.publicradio.org/chambermusic.aac' },
  { id: 'relax', genre: 'classical' as RadioGenre, name: 'Relax', label: '舒缓古典', source: 'YourClassical · American Public Media', description: '柔和的旋律，给日常一点安静。', url: 'https://relax.stream.publicradio.org/relax.aac' },
  { id: 'fipjazz', genre: 'jazz' as RadioGenre, name: 'FIP Jazz', label: 'FIP 爵士', source: 'FIP · Radio France', description: '从经典咆勃到当代灵性爵士，来自巴黎。', url: 'https://icecast.radiofrance.fr/fipjazz-hifi.aac?id=radiofrance' },
  { id: 'swissjazz', genre: 'jazz' as RadioGenre, name: 'Radio Swiss Jazz', label: '瑞士爵士', source: 'Radio Swiss Jazz · SRG SSR', description: '全天无打扰的经典摇摆、波普与拉丁爵士。', url: 'https://stream.srg-ssr.ch/srgssr/rsj/aac/192' },
  { id: 'groovesalad', genre: 'ambient' as RadioGenre, name: 'Groove Salad', label: '弛放电子', source: 'SomaFM', description: '温暖的氛围节拍与慢节奏电子律动。', url: 'https://ice1.somafm.com/groovesalad-128-aac' },
  { id: 'dronezone', genre: 'ambient' as RadioGenre, name: 'Drone Zone', label: '深空氛围', source: 'SomaFM', description: '无鼓点的深邃空间音景与长线条织体。', url: 'https://ice1.somafm.com/dronezone-128-aac' },
  { id: 'secretagent', genre: 'ambient' as RadioGenre, name: 'Secret Agent', label: '间谍酒廊', source: 'SomaFM', description: '电影感十足的沙龙爵士、弛放与 Bossa Nova。', url: 'https://ice1.somafm.com/secretagent-128-aac' },
  { id: 'rpmain', genre: 'eclectic' as RadioGenre, name: 'Radio Paradise Main', label: '精选杂食', source: 'Radio Paradise', description: '由 DJ 精心衔接的摇滚、民谣、电子与世界之声。', url: 'https://stream.radioparadise.com/aac-320' },
  { id: 'rpmellow', genre: 'eclectic' as RadioGenre, name: 'Radio Paradise Mellow', label: '柔和时光', source: 'Radio Paradise', description: '松弛、温柔且不设风格边界的随性选曲。', url: 'https://stream.radioparadise.com/mellow-320' },
  { id: 'rpworld', genre: 'eclectic' as RadioGenre, name: 'Radio Paradise World', label: '世界音乐', source: 'Radio Paradise', description: '跨越洲际的传统声响与当代跨界律动。', url: 'https://stream.radioparadise.com/world-etc-320' },
] as const;
export type RadioStation = typeof radioStations[number];
export type RadioPhase = 'idle' | 'connecting' | 'playing' | 'buffering' | 'retrying' | 'stopped' | 'error';
export type RadioState = { station: RadioStation | null; phase: RadioPhase };

/** One live connection at a time. Stop releases the connection; resume rejoins live. */
export class RadioSession {
  private audio: HTMLAudioElement | null = null;
  private timer: ReturnType<typeof setTimeout> | undefined;
  private generation = 0;
  private station: RadioStation | null = null;
  private attempts = 0;
  private volume = .7;
  constructor(private changed: (state: RadioState) => void, private createAudio = () => new Audio()) {}
  private publish(phase: RadioPhase) { this.changed({ station: this.station, phase }); }
  private release() {
    clearTimeout(this.timer); this.timer = undefined;
    this.generation++;
    const audio = this.audio;
    this.audio = null;
    if (audio) {
      audio.onplaying = audio.onwaiting = audio.onstalled = audio.onerror = audio.onended = null;
      audio.pause(); audio.removeAttribute('src'); audio.load();
    }
  }
  start(station: RadioStation) {
    this.station = station; this.attempts = 0;
    this.connect();
  }
  private connect() {
    this.release();
    const generation = this.generation;
    const audio = this.createAudio(); this.audio = audio;
    audio.preload = 'none'; audio.volume = this.volume;
    const active = () => generation === this.generation;
    const fail = () => {
      if (!active()) return;
      this.release();
      if (this.attempts++ < 2) {
        this.publish('retrying');
        this.timer = setTimeout(() => this.connect(), this.attempts * 2000);
      } else this.publish('error');
    };
    const timeout = () => { clearTimeout(this.timer); this.timer = undefined; this.timer = setTimeout(fail, 15000); };
    audio.onplaying = () => { if (active()) { clearTimeout(this.timer); this.timer = undefined; this.publish('playing'); } };
    audio.onwaiting = audio.onstalled = () => { if (active()) { this.publish('buffering'); if (!this.timer) timeout(); } };
    audio.onerror = audio.onended = fail;
    this.publish(this.attempts ? 'retrying' : 'connecting');
    audio.src = this.station!.url;
    timeout();
    void audio.play().catch(error => {
      if (!active()) return;
      if (error?.name === 'NotAllowedError') { this.release(); this.publish('error'); }
      else fail();
    });
  }
  stop() { this.release(); this.publish('stopped'); }
  clear() { this.release(); this.station = null; this.publish('idle'); }
  setVolume(value: number) { this.volume = Math.max(0, Math.min(1, value)); if (this.audio) this.audio.volume = this.volume; }
  dispose() { this.release(); }
}
