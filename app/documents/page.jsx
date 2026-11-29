import InnerPage from '@/components/layout/InnerPage';
import DocumentLibrary from '@/components/ui/DocumentLibrary';
import { allDocuments } from '@/lib/content';

export const metadata = {
  title: 'Document library',
  description: 'Search every public document of A.M. Reddy Memorial College of Engineering & Technology: NAAC, AICTE, syllabus, Board of Studies, calendars, MoUs and notices.',
  alternates: { canonical: '/documents' },
};

export default function DocumentsPage() {
  const docs = allDocuments().map(({ title, href, bytes, year, category, group, date }) => ({ title, href, bytes, year, category, group, date }));
  return (
    <InnerPage
      path="/documents"
      title="Document library"
      intro={`${docs.length} public documents in one searchable place. File sizes are shown before you download.`}
      wide
    >
      <DocumentLibrary docs={docs} />
    </InnerPage>
  );
}
