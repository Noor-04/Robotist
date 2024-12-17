import { CommonFooter } from '@/components/footer/common';
import { CommonHeader } from '@/components/header/common';
import { CommonLayout } from '@/components/layout/common';
import { AboutHero } from '@/components/pages/about/hero';
import { AboutSection1 } from '@/components/pages/about/section-1';
import { AboutSection2 } from '@/components/pages/about/section-2';
import { AboutSection3 } from '@/components/pages/about/section-3';
import { AboutSection4 } from '@/components/pages/about/section-4';
import { ContactForm } from '@/components/pages/contact';

export default function About() {
  return (
    <CommonLayout
      header={<CommonHeader />}
      footer={
        <>
          <ContactForm />
          <CommonFooter />
        </>
      }
    >
      <AboutHero />
      <AboutSection1 />
      <AboutSection2 />
      <AboutSection3 />
      <AboutSection4 />
    </CommonLayout>
  );
}
