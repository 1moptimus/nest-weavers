# Editing guide (for the Nest Weavers team)

Use this to update projects, photos and page text every few months. You do not need to touch code.

## Before you start

1. Ask the site owner to add your GitHub account as a collaborator with **write** access to the repository.
2. Open `https://nestweavers.com/admin` and click **Login with GitHub**. Approve the access request on the GitHub popup.

## Editing

- **Projects**: open _Projects_, pick one or click _New Project_. Fill in title, summary, location, year, category and the photos. Lower _Display order_ numbers appear first. Tick _Hidden from site_ to take a project off the website without deleting it.
- **Page titles, intro text and content blocks** (Home, Why Us, About Us, Gallery, Contact Us): open _Page text_. Under _Content sections_ you can add, remove and reorder blocks, and choose its layout: cards, numbered steps or a bullet list (centred), or large statements, columns, tiles (a grid of titled tiles), questions (each title in a speech bubble, alternating left and right), rows, a highlighted band, a timeline, questions and answers (each question opens to show its text), a closing message with a consultation button, or an icon grid (two columns in a frame; choose each item's _Icon_ from the list: calendar, layers, shield, home, globe, clipboard, palette or handshake). On the For NRIs page, closing messages always appear at the very end, after the projects. The For NRIs page also has its own _Hero photo_ and _Hero photo description_, like Home. The About Us page has _At a glance_: an optional heading and key points shown as a bulleted list beside the founders photo, each with a title (in bold) and optional text (the first two points are also the description search engines show). Its _Story paragraphs_ (one entry per paragraph) show there instead only while _At a glance_ is empty.
- **Home page photo**: in _Page text > Home_, _Hero photo_ sets the large photo at the top of the home page. Use a calm landscape shot at least 2400px wide; the title sits on a panel over its lower-left corner, so keep the main subject toward the right. Always fill in _Hero photo description_ (what the photo shows) as well, or the save will fail. Leave the photo empty to use the first project's cover. _Hero slideshow_ shows several photos in rotation instead: add two or more, each with a description, in the order you want them; while it has photos, the single _Hero photo_ is not used. _Hero video (YouTube link)_ plays a YouTube video silently on a loop over those photos: paste the video's link (for a newer video, paste its link here). To start partway in, add the time to the end of the link, for example `&t=22s` (YouTube's _Share > Start at_ makes such a link); each loop goes back to that point. Captions are always off. The photos show while it loads, and instead of it on phones or browsers that block autoplay, so keep the slideshow filled. Clear the link to show only the photos. _Highlight band headline_ is the large line in the band below Recent projects (for example years of experience and area completed).
- **Home page projects**: the first three published projects with a cover photo (by _Display order_) appear under _Recent projects_.
- **Map pins** (projects without photos): open _Map pins_ and add a name, area or town, and the map position (in Google Maps, right-click the building and copy latitude and longitude). The map is not shown on the site at the moment, so these pins are not visible. A project with photos belongs under _Projects_ instead.
- **Contact form dropdowns**: in _Page text > Contact Us_, _Form dropdowns_ lists the optional questions on the contact form (where you are based, property type, budget and so on). Edit a question or its choices, reorder them, or remove one. Answers arrive in the enquiry email under the question text, so keep questions short.
- **Photos**: upload through the image field. Use landscape JPG or PNG files, at least 1600px wide, under 5 MB. The site resizes them automatically.

## Publishing

1. Click **Save** to create a draft, then **Set status > Ready**, then **Publish**. (Ask the site owner if you do not see these options.)
2. The website rebuilds automatically. Allow about 2 minutes, then check the live site.

## If something goes wrong

- A save fails with a field error: fill in the highlighted field (most often a missing title or year).
- The change is not visible after a few minutes: hard-refresh the page, then tell the site owner.
- To undo a change: ask the site owner to revert it in the repository history.
