import { Helmet } from 'react-helmet-async'
import { useApp } from '../../context/AppContext'

const SEOHelmet = ({ title, description, url = 'https://khobara-khazaen.com' }) => {
  const { lang } = useApp()
  const fullTitle = title
    ? `${title} | خبراء الخزائن`
    : 'خبراء الخزائن - أفضل محلات الخزائن الفاخرة'
  const desc = description || 'خبراء الخزائن - أفضل تشكيلات الخزائن والدواليب الفاخرة بجودة عالية'

  return (
    <Helmet>
      <html lang={lang} dir={lang==='ar'?'rtl':'ltr'} />
      <title>{fullTitle}</title>
      <meta name="description"        content={desc} />
      <meta name="robots"             content="index, follow" />
      <link rel="canonical"           href={url} />
      <meta property="og:title"       content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:url"         content={url} />
      <meta property="og:locale"      content={lang==='ar'?'ar_SA':'en_US'} />
      <meta name="twitter:card"       content="summary_large_image" />
      <script type="application/ld+json">{JSON.stringify({
        '@context':'https://schema.org',
        '@type':'FurnitureStore',
        'name':'خبراء الخزائن',
        'url': url,
        'telephone':'+9639963765347',
        'areaServed':'SA',
        'availableLanguage':['Arabic','English']
      })}</script>
    </Helmet>
  )
}
export default SEOHelmet
