import * as React from "react"
import type { HeadFC, PageProps } from "gatsby"

import { graphql, Link } from "gatsby"
import Layout from "../../components/layout/Layout"
import Seo from "../../components/seo/Seo"
import { GlobalContext, globalState } from "../../context/context"


export const Head = ({ data }: PageProps<Queries.SuccessPageQuery>) => {

  return (
    <Seo favicon={data.wpMenu?.favicon?.favikon?.sourceUrl || ''} url={data?.site?.siteMetadata?.url || ''} title={ 'Success Page'} description={ ''} noindex={true}></Seo>)
}

const SuccessPage: React.FC<PageProps<Queries.SuccessPageQuery>> = ({ data }: PageProps<Queries.SuccessPageQuery>) => {
  //@ts-ignore
  const state = globalState(data)
  return <GlobalContext.Provider value={state}>
    <Layout>
   <section className="container-new mb-[100px]">
   <h1 className="text-page mb-[30px]">
   Спасибо за оплату!
    </h1> 
       <Link className={'button-primary max-w-[300px]'} to={'/trainings_1323q'}
                       >Оплатить еще раз</Link>
   </section>
    </Layout>
  </GlobalContext.Provider>
}

export default SuccessPage

export const query = graphql` query SuccessPage {

   wpMenu(slug: {eq: "osnovnoe"}) {
    favicon {
      favikon {
        sourceUrl
      }
    }
    formMails {
      formsMails {
        email
      }
    }
  }

  allWpMenuItem(filter: {parentId: {eq: null}}, sort: {order: ASC}) {
    nodes {
        label
        url
        childItems {
            nodes {
                url
                label
                childItems {
                    nodes {
                        url
                        label
                    }
                }
            }
        }
    }
}
  allFile {
    nodes {
      name
      publicURL
    }
  }
  site {
    siteMetadata {
      title
      url
    }
  }
  allWpCommonSection {
    nodes {
      slug
      cookies {
        fieldGroupName
        cookiesPolitikaKonfidenczialnosti {
          publicUrl
        }
      }
 
     footer {
        footerAdresSajta
        footerContactsZagolovok
        footerKopirajt
        footerMenuZagolovok
        footerSocialRemarka
        footerSocialZagolovok
        footerContactsSpisok {
          footerContactsEstKommentarij
          footerContactsHref
          footerContactsKommentarij
          footerContactsTekst
        }
        footerLogotip {
          altText
          gatsbyImage(
            width: 200
            outputPixelDensities: 2
            formats: WEBP
            placeholder: NONE
          )
        }
        footerPublichnayaOferta {
          publicUrl
        }
        footerSocialSpisok {
          footerSocialAdres
          footerSocialTekst
          footerSocialIkonka {
            altText
            gatsbyImage(width: 100, outputPixelDensities: 2, formats: WEBP)
          }
        }
        footerPolitikaKonfidenczialnosti {
          publicUrl
        }
        footerSoglasieNaObrabotkuPersonalnyhDannyh {
          publicUrl
        }
        footerSoglasieNaReklamu {
          publicUrl
        }
      }
      header {
        headerAdresSajta
        headerLogotipAlt
        headerTelefon
        headerLogotip {
          altText
          gatsbyImage(outputPixelDensities: 2, width: 100, formats: WEBP,  placeholder: NONE)
        }
      }
    }
  }

}
`

