import type { GatsbyConfig } from "gatsby"
require("dotenv").config({
  path: `.env.${process.env.NODE_ENV}`,
})

const config: GatsbyConfig = {
  siteMetadata: {
    title: `Little Sweet Lemon`,
    url: process.env.BASE_URL || 'http://localhost:9000',
  },
  graphqlTypegen: true,
  plugins: [
    {
      resolve: 'gatsby-source-wordpress',
      options: {
        url: process.env.GATSBY_GRAPHQL_ENDPOINT || "https://admin.littlesweetlemon.ru/graphql",
        type: {
          MediaItem: {
            localFile: {
              excludeByMimeTypes: [ 
                `image/png`,
                `video/mp4`,
                `application/pdf`,],
            },
          },
        },
        schema: {
          timeout: 120000, // 120 секунд
          perPage: 1,
        },
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `images`,
        path: `${__dirname}/src/images`,
        // timeout: 60000 <- УДАЛЁН, т.к. плагин не поддерживает timeout
      },
    },
    {
      resolve: `gatsby-plugin-sharp`,
      options: {
        // icon: 'src/images/gatsby-icon.png' <- УДАЛЁН, т.к. эта опция для gatsby-plugin-manifest
      },
    },
    {
      resolve: `gatsby-plugin-manifest`,
      options: {
        name: `Детские развивающие тренажеры Little Sweet Lemon`,
        short_name: `Little Sweet Lemon`,
        description: `Производство развивающих тренажеров для нужд детей, проходящих путь восстановления и тренировок разных групп мышц. Чуткий подход к восстановлению детей`,
        lang: `ru`,
        display: `standalone`,
        icon: `src/images/gatsby-icon.png`, // <-- Правильное место для иконки
        icons: [
          {
            src: `/favicons/android-chrome-192x192.png`,
            sizes: `192x192`,
            type: `image/png`,
          },
          {
            src: `/favicons/android-chrome-512x512.png`,
            sizes: `512x512`,
            type: `image/png`,
          },
        ],
        start_url: `/`,
        background_color: `#000`,
        theme_color: `#fff`,
      },
    },
    "gatsby-plugin-image",
    "gatsby-transformer-sharp",
    "gatsby-plugin-postcss",
  ],
}

export default config
