export const errorContent = {
  en: {
    home: 'Return home',
    retry: 'Try again',
    404: {
      title: 'Page not found',
      description: 'This page may have moved, or the address may be incorrect.'
    },
    500: {
      title: 'Something went wrong',
      description: 'We could not display this page. Please try again or return to the home page.'
    }
  },
  fa: {
    home: 'بازگشت به صفحهٔ اصلی',
    retry: 'تلاش دوباره',
    404: {
      title: 'صفحه پیدا نشد',
      description: 'ممکن است صفحه جابه‌جا شده باشد یا نشانی آن درست نباشد.'
    },
    500: {
      title: 'مشکلی پیش آمده است',
      description: 'نمایش این صفحه ممکن نشد. دوباره تلاش کنید یا به صفحهٔ اصلی برگردید.'
    }
  },
  nl: {
    home: 'Terug naar de homepage',
    retry: 'Opnieuw proberen',
    404: {
      title: 'Pagina niet gevonden',
      description: 'Deze pagina is mogelijk verplaatst of het adres is onjuist.'
    },
    500: {
      title: 'Er is iets misgegaan',
      description:
        'Deze pagina kon niet worden weergegeven. Probeer het opnieuw of ga terug naar de homepage.'
    }
  }
};

export function errorLocale(pathname) {
  const locale = pathname.split('/')[1];
  return Object.hasOwn(errorContent, locale) ? locale : 'en';
}
