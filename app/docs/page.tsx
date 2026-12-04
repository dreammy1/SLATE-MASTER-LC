import SlateVisitorShell from '@/components/SlateVisitorShell';

export const metadata = {
  title: 'Slate Documentation — System Guide',
  description: 'Architecture, workflows, feature map, and developer guidance for Slate DevOps OS.',
};

export default function DocumentationPage() {
  return <SlateVisitorShell docsOnly />;
}
