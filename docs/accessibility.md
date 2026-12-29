# Reduced motion and accessibility

**Native controls.** The real input or button lies on top of the drawing, invisible but in the same place. It takes the focus, the clicks and the keys, and it is what assistive technology sees. The birds are hidden from it.

**Labels.** Use a real `label`, or `aria-label` where there is no room for one.

**Focus.** Every control has a clear focus ring for keyboard users.

**Reduced motion.** If the system asks for less motion, no bird flies. They fade in where they belong and stand still. The kit follows the setting while the page is open.

**Color.** The state never depends on the birds alone: the ground of a control changes as well.

**Without WebGL.** If the browser cannot draw the birds, the kit says so in the console and shows plain marks instead. The controls keep working.
