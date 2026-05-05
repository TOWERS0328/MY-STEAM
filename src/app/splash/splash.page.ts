import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SplashScreen } from '@capacitor/splash-screen';

@Component({
  selector: 'app-splash',
  templateUrl: './splash.page.html',
  styleUrls: ['./splash.page.scss'],
  standalone: false
})
export class SplashPage implements OnInit {

  constructor(private router: Router) {}

  ngOnInit() {
    SplashScreen.hide();
    this.runSplashAnimation();
  }

  async runSplashAnimation() {
    const control = document.getElementById('controlImg');
    const container = document.getElementById('splashContainer');

    // Fase 1: Entrada con rebote
    control?.classList.add('float-in');
    await this.wait(1000);

    // Fase 2: Pulso de poder
    control?.classList.remove('float-in');
    control?.classList.add('pulse');
    await this.wait(1100);

    // Fase 3a: Glitch
    control?.classList.remove('pulse');
    control?.classList.add('glitch');
    await this.wait(300);

    // Fase 3b: Destrucción + partículas + flash
    control?.classList.remove('glitch');
    control?.classList.add('shatter');
    this.spawnParticles(container);
    this.flashScreen(container);
    await this.wait(700);

    // Fade out
    container?.classList.add('animate__animated', 'animate__fadeOut');
    await this.wait(500);

   // Navegar al home (ahora dentro de los tabs)
    this.router.navigate(['/tabs/home'], { replaceUrl: true });
  }

  spawnParticles(container: HTMLElement | null) {
    if (!container) return;
    const colors = ['#39ff14', '#00ff88', '#ffffff', '#aaff44'];
    for (let i = 0; i < 35; i++) {
      const p = document.createElement('div');
      const angle = Math.random() * Math.PI * 2;
      const dist = 80 + Math.random() * 200;
      const size = 4 + Math.random() * 8;
      p.style.cssText = `
        position: absolute;
        width: ${size}px; height: ${size}px;
        left: calc(50% - ${size / 2}px);
        top: calc(45% - ${size / 2}px);
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
        --dx: ${Math.cos(angle) * dist}px;
        --dy: ${Math.sin(angle) * dist}px;
        animation: particleFly ${0.5 + Math.random() * 0.7}s ease-out ${Math.random() * 0.15}s forwards;
        pointer-events: none;
      `;
      container.appendChild(p);
      setTimeout(() => p.remove(), 1200);
    }
  }

  flashScreen(container: HTMLElement | null) {
    if (!container) return;
    const flash = document.createElement('div');
    flash.className = 'screen-flash';
    container.appendChild(flash);
    setTimeout(() => flash.remove(), 400);
  }

  wait(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}
