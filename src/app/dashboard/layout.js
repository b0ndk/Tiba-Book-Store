export const metadata = {
  title: 'لوحة التحكم | مؤسسة طيبة للنشر والتوزيع',
  description: 'إدارة الكتب والمستخدمين والطلبات من خلال لوحة تحكم مؤسسة طيبة للنشر والتوزيع.',
  openGraph: {
    title: 'لوحة التحكم | مؤسسة طيبة للنشر والتوزيع',
    description: 'إدارة الكتب والمستخدمين والطلبات من خلال لوحة تحكم مؤسسة طيبة للنشر والتوزيع.',
    type: 'website',
    locale: 'ar_AR',
  },
};

export default function DashboardLayout({ children }) {
  return (
    <div>{children}</div>
  )
}
