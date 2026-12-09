import '../page-script';
import Varstor from 'varstor';
import Gallery from '@page/components/Gallery/Gallery';

await Varstor.add({
  imagesData: [],
  pageHref: "",
  pageTitle: "",
  thumbnailUrlsExclude: "",
  thumbnailUrlsInclude: "",
  originalHrefExclude: "",
  originalHrefInclude: "",
});

Gallery({}, document.body, { isNoShadow: true });
