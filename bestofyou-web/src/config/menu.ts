export interface MenuItem {
  titleKey: string;
  itemKeys: string[];
}

export interface MenuConfig {
  behandlungen: MenuItem[];
}

export const menuConfig: MenuConfig = {
  behandlungen: [
    {
      titleKey: 'botox',
      itemKeys: [
        'augenbrauenlifting',
        'migraeneBehandlung',
        'schwitzenBehandlung',
        'zaehneknirschenBehandlung',
        'bunnyLines',
        'gesichtsverschmaelerung',
        'gummySmile',
        'kraehenfuesse',
        'lipFlip',
        'microBotox',
        'mundwinkelAnheben',
        'nasenspitzeAnheben',
        'stirnfalten',
        'zornesfalte',
      ],
    },
    {
      titleKey: 'hyaluron',
      itemKeys: [
        'hyaluronidase',
        'jawlineContouring',
        'kinnaufbau',
        'lippenAufspritzen',
        'marionettenfalten',
        'mundfalten',
        'nasenkorrektur',
        'russianLipps',
        'nasolabialfalte',
        'traenenrinne',
        'vLift',
        'wangenaufbau',
      ],
    },
    {
      titleKey: 'biostimulatoren',
      itemKeys: [
        'polynukleotide',
        'prpBehandlung',
        'profhilo',
        'radiesse',
        'sculptra',
        'skinbooster',
      ],
    },
    {
      titleKey: 'antiAging',
      itemKeys: [
        'prpBehandlungAntiAging',
        'mesotherapie',
        'halsstraffung',
        'dekolleteVerjuengung',
        'handverjuengung',
        'fadenlifting',
        'sonnengeschaedigteHaut',
      ],
    },
    {
      titleKey: 'bodyshaping',
      itemKeys: ['abnehmespritze', 'lipolyse', 'sculptraBody'],
    },
  ],
};
