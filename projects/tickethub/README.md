# tickets

**Target Mastery Level:** Advanced

**GitHub Repository:** https://github.com/metallic27/tickets

**Team Members:** Maddix & Emmy

## 1. Audience & Task
TicketHub is designed for people looking to browse upcoming live shows, select artist, choose arena seating sections on an venue map, and calculate their total ticket cost before confirming.


## Who Built What
- **Emmy:** Built `index.html` and `styles.css` (the top navbar, hero section, 3-column concert card grid, mobile media queries, and concert images). and the concert page (that shows a list of upcoming concert)
- **Maddix:** Built `tickets.html`, `tickets.css`, `README`, and `script.js` (the dynamic banner that loads the artist from the URL, the clickable arena map, the ticket cart and total calculator, keyboard focus outlines, and mobile stacking).
- Both of us pulled, edited, tested, committed, and pushed our own changes to our private GitHub repo.


## Basic Testing (375px, 1200px & Tab Key)
- **375px (Mobile):** Tested both pages in Chrome DevTools at `375px`. On `index.html`, the concert grid switches from 3 columns down to 1 column with no horizontal scrolling. On `tickets.html`, the cart stacks underneath the arena map and the map sections stack into 1 column so nothing gets cut off.
- **1200px (Desktop):** Tested both pages at `1200px`. `index.html` shows 3 concert cards per row, and `tickets.html` shows the arena map on the left with the sticky ticket cart on the right.
- **Tab Key:** Pressed `Tab` through every link and button on both pages. Every clickable link and button shows a bright orange outline when focused, and the disabled `Balcony 201 (Sold Out)` button gets skipped properly.


## Proficient User Testing
- **Tester 1 ([keira]):** Clicked "Buy Ticket" on Burna Boy, tried `Balcony 201 (Sold Out)`, saw it was disabled, picked `Sec 103`, and clicked `Confirm`. Finished with no hints. *Learned:* Putting `(Sold Out)` in the button label prevented confusion when clicking it did nothing.
- **Tester 2 ([Yaya]):**check the website page and the search btn to make sure everything looks good

## Advanced JS Interactions & Techniques
1. **Dynamic Concert Banner (`URLSearchParams`):** Each "Buy Ticket" link passes `?concert=0` through `?concert=5`. On load, `loadConcertBanner()` which reads `new URLSearchParams(window.location.search)` to swap the banner image, tour badge, artist, and date/time. *Helps visitors:* Loads the exact show they clicked without needing six separate HTML pages.
2. **Interactive Arena & Cart (`data-*` Attributes & Array Methods):** Clicking a section reads `dataset.name` and `dataset.price` and updates the `cart` array using `.find()`, `.filter()`, and `.some()`. `renderCart()` recalculates the total (`toFixed(2)`), builds `+`/`-` buttons, and highlights selected map sections in green. *Helps visitors:* Lets users test seat options and adjust quantities with live feedback.

## Nielsen's heuristics 
**visibility of System Status:** Hovering or clicking seats updates the text under the map, turns selected seats green, and updates the total. **works well**
**Match Between System and Real World:** the map puts `stage` at the top `vip floor` in the middle and side and back section around it just like real world arenas **works well**
**User Control and Freedom:** every ticket in the cart has a  `+` and `-` button so te user can change the ammout or remove tickets **works well but could add a clear cart button for improvemnt**
**Consistency and Standards:** both pages use the same color theme to make it feel consistent **works well**
**Error Prevention:** `Balcony 201` is disabled so nobody can buy sold out tickets and click `confrirm` on empty cart shows a read warning instead of submitting nothing **works well, but could grey it out tell item is in cart for improvment**

## Demo
- **Layout Test (Expected vs. Actual vs. Fix):** Expected the artist photos to frame each performer's face cleanly inside the `200px` cards and banner. Actual result: default `object-fit: cover` cropped the tops of heads off. Fix: added `object-position: center 25%` in `styles.css` and `tickets.css` so faces stay centered.



## AI Use Citation
- **Gemini:** Used to help debug JavaScript `URLSearchParams`, adjust some CSS image framing, verify `375px`/`1200px` and `Tab` accessibility, and review the rubric's requirements. many just review and how to impliment ideas to fit. aka brainstoming...
-**chatgbt:**used to help debug my JavaScript if/else statement that checks whether a concert matches what the user types. it helped me understand how to use includes() to check for matching concert information and how to use the style.display 
and also to understand how to add a linear gradient to my CSS background image. The gradient makes the image darker, allowing the text on top of the image to be easier to read.even though it doesnt work for me
