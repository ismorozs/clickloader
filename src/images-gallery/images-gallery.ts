import '../page-script';
import Varstor from 'varstor';
import Gallery from '@page/ui/components/Gallery/Gallery';

await Varstor.add({
  imagesData: [],
  options: {},
});

Gallery({}, document.body);
