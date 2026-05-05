import Layout from '@/components/Layout';import SimpleTable from '@/components/SimpleTable';import { partners } from '@/lib/sampleData';
export default function Partners(){return <Layout><h2 className='text-2xl mb-4'>Partner CRM</h2><SimpleTable title='partners' data={partners} columns={['company_name','category','country','partner_type','status','contact_email']}/></Layout>}
