import { CommonHeader } from '@/components/header/common';
import { CommonLayout } from '@/components/layout/common';
import { LandingHero } from '@/components/pages/landing/hero';
import { LandingTwo } from '@/components/pages/landing/landing-2';
import { LandingThree } from '@/components/pages/landing/landing-3';
import { LandingFive } from '@/components/pages/landing/landing-5';
import { LandingOne } from '@/components/pages/landing/landing-1';
import { LandingFour } from '@/components/pages/landing/landing-4';
import { CommonFooter } from '@/components/footer/common';
import { ContactForm } from '@/components/pages/contact';


export default function Home() {
  return (
    <>
      <CommonLayout
        header={<CommonHeader />}
        footer={
          <>
            <ContactForm />
            <CommonFooter />
          </>
        }
      >
        <LandingHero />
        <LandingOne />
        <LandingTwo />
        <LandingThree />
        <LandingFour />
        <LandingFive />
      </CommonLayout>
    </>
  );
}
