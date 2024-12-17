import { CommonHeader } from '@/components/header/common';
import { CommonLayout } from '@/components/layout/common';
import { CommonFooter } from '@/components/footer/common';
import { ServiceHero } from '@/components/pages/service/hero';
import { ServiceOne } from '@/components/pages/service/service-1';
import { ServiceTwo } from '@/components/pages/service/service-2';
import { ServiceThree } from '@/components/pages/service/service-3';
import { ContactForm } from '@/components/pages/contact';

export default function Service() {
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
        <ServiceHero />
        <ServiceOne />
        <ServiceTwo />
        <ServiceThree />
      </CommonLayout>
    </>
  );
}
