import { useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Heart,
  QrCode,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';

import qrImage from './fotos/qr.png';
import roseImage from './fotos/img1.jpeg';
import cakeImage from './fotos/img2.jpeg';
import giftImage from './fotos/img3.jpeg';

const wishes = [
  {
    title: 'Más magia',
    text: 'Que nunca te falten las sorpresas bonitas, los planes espontáneos y los motivos para brillar.',
    icon: <Sparkles size={16} strokeWidth={1.8} />,
  },
  {
    title: 'Más amor',
    text: 'Que te rodee siempre un amor sincero, de ese que acompaña, cuida y celebra cada logro.',
    icon: <Heart size={16} strokeWidth={1.8} />,
  },
  {
    title: 'Más felicidad',
    text: 'Que encuentres alegría en los días grandes y también en las pequeñas cosas de cada día.',
    icon: <Sun size={16} strokeWidth={1.8} />,
  },
];

function App() {
  const [isLetterOpen, setIsLetterOpen] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen overflow-hidden bg-[#fffaf7] text-[#64263e]">
      <header className="relative z-20 mx-auto flex max-w-[1160px] items-center justify-between px-6 py-5 md:px-10 md:py-7">
        <button
          className="group flex items-center gap-1 text-[14px] font-semibold tracking-[-0.02em] text-[#742b48]"
          onClick={() => scrollTo('inicio')}
          aria-label="Volver al inicio"
        >
          para <span className="font-bold">Glaimar</span>
          <Heart className="transition-transform group-hover:scale-110" size={14} fill="currentColor" />
        </button>
        <div className="flex items-center gap-5 text-[10px] font-semibold tracking-[0.08em] text-[#6e4a55] md:gap-8">
          <button className="hidden transition-colors hover:text-[#b72b50] sm:block" onClick={() => scrollTo('deseos')}>
            Mis deseos
          </button>
          <button
            className="rounded-full border border-[#e8b8c5] px-4 py-2 transition-all hover:-translate-y-0.5 hover:border-[#b72b50] hover:bg-white"
            onClick={() => scrollTo('carta')}
          >
            Una sorpresa <ArrowUpRight className="ml-1 inline-block" size={11} />
          </button>
        </div>
      </header>

      <main>
        <section id="inicio" className="relative mx-auto flex min-h-[540px] max-w-[1160px] items-center px-6 pb-16 pt-5 md:min-h-[610px] md:px-10 md:pb-24 md:pt-2">
          <div className="absolute -left-32 top-14 h-[410px] w-[640px] rounded-[45%] bg-[#fde8ed] md:h-[485px]" />
          <div className="relative z-10 grid w-full items-center gap-14 md:grid-cols-[1.02fr_0.98fr] md:gap-10">
            <div className="max-w-[560px]">
              <p className="mb-6 flex items-center gap-3 text-[9px] font-bold uppercase tracking-[0.25em] text-[#bd3b5d]">
                <span className="h-px w-6 bg-[#bd3b5d]" /> Hoy celebramos tu vida
              </p>
              <h1 className="max-w-[510px] font-serif text-[60px] font-bold leading-[0.88] tracking-[-0.065em] text-[#63233d] sm:text-[76px] md:text-[86px]">
                Feliz
                <br />
                cumpleaños,
                <br />
                <em className="font-normal text-[#b72b50]">Glaimar.</em>
              </h1>
              <p className="mt-7 max-w-[430px] text-[13px] leading-[1.8] text-[#755863] md:mt-8">
                Hoy el mundo tiene una razón más para sonreír: es tu día. Esta página es para recordarte lo especial que eres para nosotros mi cucarron y cuánto me alegra compartir la vida contigo.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4 md:mt-8">
                <button
                  className="rounded-full bg-[#b72b50] px-5 py-3 text-[10px] font-bold text-white shadow-[0_10px_20px_rgba(183,43,80,0.2)] transition-all hover:-translate-y-1 hover:bg-[#982441]"
                  onClick={() => scrollTo('carta')}
                >
                  Tengo algo para ti <ArrowDown className="ml-1 inline-block" size={12} />
                </button>
                <button
                  className="text-[10px] font-bold text-[#a92b4b] underline-offset-4 transition-all hover:text-[#70213a] hover:underline"
                  onClick={() => scrollTo('deseos')}
                >
                  Leer mis deseos
                </button>
              </div>
            </div>

            <div className="relative mx-auto flex h-[350px] w-full max-w-[430px] items-center justify-center md:h-[440px] md:max-w-none">
              <div className="absolute right-[3%] top-[3%] h-[278px] w-[278px] rounded-full border-[14px] border-[#f2c6d1] bg-[#eac3cc] shadow-[0_18px_35px_rgba(124,43,68,0.08)] sm:h-[330px] sm:w-[330px] md:right-[2%] md:top-[6%] md:h-[360px] md:w-[360px]" />
              <div className="relative right-[2%] z-10 h-[255px] w-[255px] overflow-hidden rounded-full shadow-[0_15px_35px_rgba(93,35,58,0.16)] sm:h-[305px] sm:w-[305px] md:h-[332px] md:w-[332px]">
                <img className="h-full w-full object-cover" src={roseImage} alt="Ramo de rosas rosadas para Glaimar" />
                <div className="absolute inset-0 bg-[#512939]/20 mix-blend-multiply" />
              </div>
              <div className="absolute right-[-1%] top-[3%] z-20 flex h-7 w-7 rotate-[-2deg] items-center justify-center rounded bg-[#77b64d] text-white shadow-sm">
                <Sparkles size={17} strokeWidth={2.5} />
              </div>
              <div className="absolute bottom-[7%] right-[2%] z-20 rotate-[-5deg] rounded-lg bg-white px-5 py-3 font-serif text-[12px] font-bold italic text-[#7a2848] shadow-[0_12px_24px_rgba(85,34,52,0.14)] sm:right-[0%] md:bottom-[6%]">
                Tú día, mi persona favorita <Heart className="ml-1 inline-block" size={12} fill="currentColor" />
              </div>
              <span className="absolute bottom-[19%] left-[6%] text-2xl text-[#b72b50]">✦</span>
            </div>
          </div>
        </section>

        <section id="deseos" className="bg-[#fbedf0] px-6 py-20 md:px-10 md:py-24">
          <div className="mx-auto max-w-[960px] text-center">
            <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#bd3b5d]">Un nuevo año para ti</p>
            <h2 className="mt-4 font-serif text-[38px] font-bold leading-none tracking-[-0.045em] text-[#68243f] md:text-[48px]">Deseos de todo corazón</h2>
            <p className="mx-auto mt-4 max-w-[520px] text-[12px] leading-[1.7] text-[#856471]">Que este cumpleaños sea el comienzo de un año lleno de momentos que te hagan sentir tan querida como mereces.</p>
            <div className="mt-10 grid gap-4 text-left md:grid-cols-3 md:gap-5">
              {wishes.map((wish) => (
                <article key={wish.title} className="rounded-2xl border border-[#f4dce1] bg-[#fffaf8] p-6 transition-all hover:-translate-y-1 hover:shadow-[0_14px_25px_rgba(122,40,72,0.08)]">
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#f9dce4] text-[#c04463]">{wish.icon}</div>
                  <h3 className="mt-6 font-serif text-[18px] font-bold text-[#6b2942]">{wish.title}</h3>
                  <p className="mt-2 text-[11px] leading-[1.65] text-[#856471]">{wish.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="carta" className="mx-auto grid max-w-[1160px] items-center gap-14 px-6 py-20 md:grid-cols-2 md:gap-20 md:px-10 md:py-28">
          <div className="relative mx-auto h-[300px] w-[285px] sm:h-[350px] sm:w-[330px]">
            <div className="absolute inset-y-[-10px] right-[-12px] w-[205px] rounded-[110px_110px_16px_16px] border border-[#dc8097] sm:w-[235px]" />
            <div className="relative z-10 h-full w-[calc(100%-15px)] overflow-hidden rounded-[110px_110px_15px_15px] bg-[#f5d3dc] shadow-[0_16px_30px_rgba(102,34,60,0.1)]">
              <img className="h-full w-full object-cover" src={cakeImage} alt="Pastel de cumpleaños con velas encendidas" />
              <div className="absolute inset-0 bg-[#6e2d42]/10 mix-blend-multiply" />
            </div>
          </div>
          <div className="max-w-[480px]">
            <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#bd3b5d]">Solo para ti ♡</p>
            <h2 className="mt-4 font-serif text-[40px] font-bold leading-[0.98] tracking-[-0.05em] text-[#68243f] md:text-[50px]">Una carta para una gran persona.</h2>
            <p className="mt-5 max-w-[440px] text-[12px] leading-[1.8] text-[#856471]">Hay cosas que merecen decirse sin esperar a una ocasión especial. Pero hoy, que es tu cumpleaños, quiero decirte una de ellas...</p>
            <button
              className="mt-7 rounded-full bg-[#b72b50] px-5 py-3 text-[10px] font-bold text-white shadow-[0_10px_20px_rgba(183,43,80,0.18)] transition-all hover:-translate-y-1 hover:bg-[#982441]"
              onClick={() => setIsLetterOpen(true)}
            >
              Abrir mi carta <Heart className="ml-1 inline-block" size={12} fill="currentColor" />
            </button>
          </div>
        </section>

        <section id="sorpresa" className="bg-[#fdf0f2] px-6 py-20 md:px-10 md:py-24">
          <div className="mx-auto grid max-w-[1000px] items-center gap-12 md:grid-cols-[1.1fr_0.9fr] md:gap-20">
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#bd3b5d]">Un detalle más para ti ♡</p>
              <h2 className="mt-4 max-w-[490px] font-serif text-[40px] font-bold leading-[0.98] tracking-[-0.05em] text-[#68243f] md:text-[50px]">Todavía queda una sorpresa, mi vida.</h2>
              <p className="mt-5 max-w-[500px] text-[12px] leading-[1.8] text-[#856471]">Ojalá puedas verme con mis ojos por un instante: descubrirías la luz que llevas dentro, la ternura que regalas sin darte cuenta y lo bonito que haces cada día simplemente por estar en él.</p>
              <p className="mt-4 max-w-[500px] text-[12px] leading-[1.8] text-[#856471]">Este pequeño rincón guarda un lugar para algo especial, pensado solo para ti. Porque celebrar tu vida siempre merece un detalle más. Feliz cumpleaños, mi cielito. ♡</p>
              <div className="mt-7 h-[92px] max-w-[370px] overflow-hidden rounded-2xl bg-[#fae9ec] shadow-[0_14px_25px_rgba(108,39,63,0.08)]">
                <img className="h-full w-full object-cover object-center" src={giftImage} alt="Regalo envuelto para la sorpresa de Glaimar" />
              </div>
            </div>
            <div className="mx-auto w-full max-w-[300px] rounded-[18px] border border-[#f0d3da] bg-[#fffafa] p-4 shadow-[0_15px_30px_rgba(108,39,63,0.1)]">
              <div className="flex h-[190px] flex-col items-center justify-center rounded-[13px] border border-dashed border-[#e58ba1] bg-[#fff5f7] text-center">
                <QrCode className="text-[#b72b50]" size={30} strokeWidth={1.5} />
                <p className="mt-4 font-serif text-[16px] font-bold text-[#6b2942]">Tu código QR aquí</p>
                <p className="mt-2 max-w-[160px] text-[9px] leading-[1.5] text-[#98727e]">Espacio reservado para añadir tu sorpresa especial</p>
              </div>
              <p className="pt-4 text-center font-serif text-[12px] font-bold italic text-[#b72b50]">Un pequeño detalle, con todo mi amor ♡</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#fffaf7] px-6 py-6 text-center text-[9px] text-[#a6828c]">
        Hecho con <Heart className="mx-0.5 inline-block" size={10} fill="currentColor" /> especialmente para Glaimar · Que tengas un cumpleaños precioso
      </footer>

      {isLetterOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#4b1f32]/40 px-5 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label="Carta para Glaimar">
          <div className="relative max-h-[90vh] w-full max-w-[510px] overflow-y-auto rounded-3xl bg-[#fffaf7] p-8 shadow-2xl sm:p-12">
            <button className="absolute right-5 top-5 rounded-full p-2 text-[#8e6571] transition-colors hover:bg-[#fbedf0] hover:text-[#b72b50]" onClick={() => setIsLetterOpen(false)} aria-label="Cerrar carta">
              <X size={18} />
            </button>
            <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#bd3b5d]">Una carta para ti</p>
            <h2 className="mt-4 font-serif text-[40px] font-bold leading-none tracking-[-0.05em] text-[#68243f]">Querida Glaimar,</h2>
            <div className="mt-7 space-y-4 text-[13px] leading-[1.9] text-[#856471]">
              <p>Hoy, en tu comienzo a la mayoria de edad quiero recordarte lo increíble que eres y lo bonito que se siente compartir momentos contigo. Tienes una manera muy tuya de hacer que todo se sienta un poquito más especial.</p>
              <p>Que esta etapa de adultez te traiga calma para disfrutar lo que ya tienes, valentía para ir por lo que sueñas y muchas razones para sonreír sin darte cuenta.</p>
              <p>Gracias por ser tú. Te amo muchísimo.</p>
            </div>
            <div className="mt-8 flex items-center gap-2 font-serif text-[16px] font-bold italic text-[#b72b50]">Con todo mi amor para ti mi vida.<Heart size={15} fill="currentColor" /></div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
