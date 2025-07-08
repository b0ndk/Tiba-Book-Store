export const metadata = {
  title: 'تفاصيل الكتاب | مؤسسة طيبة للنشر والتوزيع',
  description: 'صفحة تفاصيل كتاب من إصدارات مؤسسة طيبة للنشر والتوزيع. اكتشف معلومات عن الكتاب والمؤلف وسنة النشر والسعر.',
  openGraph: {
    title: 'تفاصيل الكتاب | مؤسسة طيبة للنشر والتوزيع',
    description: 'صفحة تفاصيل كتاب من إصدارات مؤسسة طيبة للنشر والتوزيع. اكتشف معلومات عن الكتاب والمؤلف وسنة النشر والسعر.',
    type: 'article',
    locale: 'ar_AR',
  },
};

export default function BookLayout({ children }) {
  return (
    <div>{children}</div>
  )
}
