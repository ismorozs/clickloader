import '../page-script';
import Varstor from 'varstor';
import Gallery from '@page/ui/components/Gallery/Gallery';

await Varstor.add({
  imagesData: [],
  options: {},
  pageHref: "",
  pageTitle: "",
});

Gallery({}, document.body, { isNoShadow: true });
