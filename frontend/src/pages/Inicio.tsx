import HeroInicio from '../components/inicio/HeroInicio';
import MenuCategorias from '../components/inicio/MenuCategorias';
import BannerPromoSection from '../components/inicio/BannerPromoSection';
import EspaciosSection from '../components/inicio/EspaciosSection';
import CTAFinalSection from '../components/inicio/CTAFinalSection';

export default function Inicio() {
  return (
    <div>
      <HeroInicio />
      <MenuCategorias />
      <BannerPromoSection />
      <EspaciosSection />
      <CTAFinalSection />
    </div>
  );
}
