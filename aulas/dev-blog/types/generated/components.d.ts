import type { Schema, Attribute } from '@strapi/strapi';

export interface SubcomponentesImagem extends Schema.Component {
  collectionName: 'components_subcomponentes_imagems';
  info: {
    displayName: 'Imagem';
    description: '';
  };
  attributes: {
    image: Attribute.Media<'images' | 'videos'> & Attribute.Required;
    url: Attribute.String;
    target: Attribute.Boolean & Attribute.DefaultTo<false>;
  };
}

export interface SubcomponentesConfiguracaoDeSlider extends Schema.Component {
  collectionName: 'components_subcomponentes_configuracao_de_sliders';
  info: {
    displayName: 'Configura\u00E7\u00E3o de Slider';
    description: '';
  };
  attributes: {
    full_width: Attribute.Boolean & Attribute.DefaultTo<false>;
    items_desktop: Attribute.Integer & Attribute.DefaultTo<1>;
    items_mobile: Attribute.Integer & Attribute.DefaultTo<1>;
    arrows: Attribute.Enumeration<
      ['always', 'never', 'desktopOnly', 'mobileOnly']
    > &
      Attribute.DefaultTo<'always'>;
    dots: Attribute.Enumeration<
      ['always', 'never', 'desktopOnly', 'mobileOnly']
    > &
      Attribute.DefaultTo<'always'>;
    autoplay: Attribute.Boolean & Attribute.DefaultTo<false>;
    autoplay_time: Attribute.Integer & Attribute.DefaultTo<10>;
  };
}

export interface LayoutCarroselDeImagens extends Schema.Component {
  collectionName: 'components_layout_carrosel_de_imagens';
  info: {
    displayName: 'Carrosel de Imagens';
    description: '';
  };
  attributes: {
    Imagem: Attribute.Component<'subcomponentes.imagem', true> &
      Attribute.Required;
    Slider: Attribute.Component<'subcomponentes.configuracao-de-slider'> &
      Attribute.Required;
  };
}

declare module '@strapi/types' {
  export module Shared {
    export interface Components {
      'subcomponentes.imagem': SubcomponentesImagem;
      'subcomponentes.configuracao-de-slider': SubcomponentesConfiguracaoDeSlider;
      'layout.carrosel-de-imagens': LayoutCarroselDeImagens;
    }
  }
}
