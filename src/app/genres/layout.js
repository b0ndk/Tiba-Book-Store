export const metadata = {
  title: 'تصنيفات الكتب | مؤسسة طيبة للنشر والتوزيع',
  description: 'تصفح جميع تصنيفات الكتب المتوفرة في مؤسسة طيبة للنشر والتوزيع واكتشف كتبًا جديدة في مجالات متنوعة.',
  openGraph: {
    title: 'تصنيفات الكتب | مؤسسة طيبة للنشر والتوزيع',
    description: 'تصفح جميع تصنيفات الكتب المتوفرة في مؤسسة طيبة للنشر والتوزيع واكتشف كتبًا جديدة في مجالات متنوعة.',
    type: 'website',
    locale: 'ar_AR',
  },
};

export default function GenresLayout({ children }) {
  return (
    <div>{children}</div>
  )
}
