/* =====================================================================================
   BIRD UI. Web form controls operated by flocks of tiny birds.

     <input type="checkbox" id="remember" data-birds> <label for="remember">Remember me</label>
     BirdUI.start({ theme: 'songbirds', style: 'nest', shy: true, size: 'auto' });

   BirdUI.start(options)     brings every [data-birds] to life
   BirdUI.refresh(element)   picks up controls that were added later
   BirdUI.theme(name)        changes the flock and the colors, or returns the name of the theme
   BirdUI.style(name)        'nest' or 'clean', or returns the style
   BirdUI.shy(on)            birds keep away from the mouse, or returns whether they do
   BirdUI.size(number)       how large everything is, 1 is normal and 'auto' is smaller on phones, or returns the size
   BirdUI.stop()             removes everything and leaves the plain controls
   ===================================================================================== */
import { KINDS, kit } from './controls.js';
import { mannerOf } from './shy.js';
import { Title } from './title.js';

KINDS.title = Title;
for (const kind in KINDS) KINDS[kind].prototype.manner = mannerOf(kind);

export { kit as BirdUI };
export default kit;
