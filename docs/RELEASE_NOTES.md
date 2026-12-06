## Unreleased

## v0.2.52

- **Buy and edit the same barcode as many times as you like.** For toys tracked by barcode, the same barcode can now appear on more than one purchase, and editing a saved purchase no longer shows a duplicate warning. Each purchase adds its pieces to stock, so your count stays right.

## v0.2.51

- **Return loose stock too, not just serial numbers.** Supplier returns now show the toys you buy by the piece even when the same toy also has serial numbered units. Pick the toy, set how many pieces you are returning, and the stock and refund update correctly.
- **Fix a serial or barcode on any purchase.** Open a saved purchase and change the serial number or barcode right on the item line, then save. The stock record updates with the corrected number, and the old one is removed automatically. This works for both serial numbered phones and toys you track by barcode.
- **Stock numbers that always agree.** The Inventory screen now shows the same in stock count as your purchases, including toys you buy by the piece. If a toy has both serial numbered pieces and loose stock, both are added together, so you can trust the number you see.

## v0.0.9

- **Stock corrections now count everywhere.** When you add or remove pieces with Adjust in Inventory, the corrected quantity now shows in POS, in the barcode dropdown, on the dashboard and when you return stock to a supplier. Before, only the Inventory screen knew about the correction.
- **Supplier returns that finally work for toys.** Returning stock to a supplier now works for toys you buy by the piece, not just items with serial numbers. Pick the seller, scan the toy, set the quantity, and the refund is calculated from your cost price. Stock goes out, the money comes into your cash drawer, and the credit due to your supplier is updated. Editing an existing supplier return works the same way.

## v0.0.8

- **Profit you can trust, even after returns.** Your profit now takes returns into account, so a toy that comes back no longer counts as sold. Revenue, cost and profit adjust automatically, and the dashboard figure now includes every toy you sell, not just items with serial numbers.
- **See exactly what sold and what came back.** Meet the new Sold vs returned report. Pick any period and see, toy by toy, how many pieces you sold, how many were returned, what you refunded and the profit you kept. Print it in A4 or thermal with one tap.

## v0.0.7

- **Scan a toy to return it.** Scan any toy barcode on the Sale Return screen and it lands in the return list right away, with the customer, the original bill and the price they paid filled in for you. No need to type an IMEI or search by hand. If a customer bought two of the same toy, add the second piece by scanning again, and the app always protects you from refunding more pieces than were sold.
- **Toy returns with the right price and quantity.** Returns now carry the quantity and the price you set on screen, so a two piece refund pays exactly what you choose. This keeps your cash drawer and reports accurate.

## v0.0.6

- **Live label preview that matches your printer.** Print Labels now finds the printers connected to your computer, shows which one is ready, and uses the label size that printer reports. The preview updates instantly as you change size, copies, columns or fields, and every label is shown exactly as it will print. Select several toys or print many copies and you will see every page before you print.
- **Labels that fit your label printer.** Print Labels now has its own settings panel, just like Print Studio. Pick a label size such as 50 by 30 mm, choose how many labels fit per row, set copies, tune text and barcode size, and turn fields like shop name, brand, price or category on and off. Everything saves automatically, so your printer prints one neat label instead of a full page.
- **Returns without hunting for an invoice.** You can now return toys by simply choosing the customer and adding the items. No sale number is needed, so walk-in and quick returns are faster, and editing an existing return works the same way.

## v0.0.4

## v0.0.3



## v0.0.2



## v0.0.1

- **Toy updates have their own safe channel.** Fig Toys releases now use a separate installer identity and download path, so mobile POS users will never receive toy updates.

## v0.2.46



## v0.2.45



## v0.2.44

- **Release updates stay in sync.** Successful desktop releases now appear in the owner console after the installer and update files finish publishing, so you can confirm what customers received.
- **Purchase orders open faster.** New toy purchase orders now go straight to the order form without an extra product type screen.
- **Print labels in seconds.** Choose any toy, preview a clean barcode label, and print it directly or continue in Print Studio for a full preview workflow.
- **Create toys without an extra step.** New product now opens the toy form directly, so adding catalog items takes you straight to the fields you need.
- **Straight to stock receiving.** The purchase screen now opens directly to toy stock, so your team can start adding received quantities immediately without an extra selection screen.
- **Clearer forms at a glance.** Placeholder text now has stronger contrast across the app, making examples and optional fields easier to read while entering shop details.
- **A more dependable launch.** Production builds now prepare the shop database engine automatically, so launching Fig POS after an update is smoother and less likely to stop during setup.
- **A smoother desktop setup.** Fig POS now uses dedicated local ports so it can run alongside your mobile phone software without getting in the way. Start the app as usual and enjoy a cleaner launch with fewer connection conflicts.
- **Fig POS now opens smoothly on Mac.** The desktop app uses its available app icon during startup, so your shop workspace can launch without an icon loading error.
- **Welcome to Fig Toys POS.** Your shop now has a toy-focused identity with fast checkout, barcode-ready inventory, supplier stock receiving, and category-based reporting. Open the app and start organizing your toy catalog for a smoother day at the counter.
- **Build a better toy catalog.** Products can now carry the details shoppers and staff need, including recommended age, size, piece count, material, and battery requirements. Add these details while creating a toy so every item is easier to sell and manage.
- **Know your real toy stock.** Inventory now works with product quantities and barcode-ready stock instead of making every item look like an individual phone. Managers can adjust quantities with a clear audit trail, while cashiers keep a simple read-only stock view.
- **Receive toy stock faster.** Purchases now use one simple toy-stock flow with quantities, optional barcodes, supplier selection, and payment tracking. Add a product, enter how many arrived, and record the purchase without phone-specific details.
- **A faster checkout for every toy.** Fig Toys POS now lets you scan a barcode or search by toy name, add any quantity to the cart, apply discounts, and collect cash, card, bank, or credit payments without IMEI or phone-specific steps.
- **Simpler toy returns.** Sale and supplier returns now support quantity-based toy lines with clear reason and item-condition tracking, so refunds, stock updates, and return history stay easy to understand.
- **Create ready-to-sell toy sets.** Toy bundles let you group products into gift packs and sell them at one simple price. Open Toy bundles, choose the included toys and quantities, and create your first pack for birthdays, holidays, or everyday gifts.
- **See your toy shop clearly.** Dashboard and stock reports now speak the language of toy shops, showing sellable toy quantities, category sales, low-stock products, and category-based stock value instead of phone status metrics.
- **A cleaner toy-shop workspace.** Phone-only navigation and customer-facing wording have been cleared from the active experience. Search, scanning, reports, reservations, purchase orders, printing, help, and settings now guide staff around toys, barcodes, and quantities.
- **Ready-to-explore demo shop.** Run `npm run seed:demo` in the backend to add 10 sample brands, categories, colors, suppliers, customers, toys, bundles, and opening-stock records. The demo data is safe to run again without creating duplicates.
- **Create products your way.** Mobile brands are gone from the toy catalog, and the New Toy form now uses a clear Product name field with a **+ Add new brand** option. Add a brand immediately when it is missing, then continue creating the toy without leaving the form.

## v0.2.43

- **Your payment request is never lost.** If you send a renewal payment and the app closes or restarts, Fig POS remembers it. Reopen the payment window and you will see your request still waiting for approval, so you never have to send it twice.

## v0.2.42

- **Updates install automatically.** Fig POS now downloads a new version in the background and applies it when you quit, so every shop stays current without hunting for the installer.
## v0.2.41

- **Cleaner restarts.** If a previous Fig POS process is still holding the local port, the app now clears it automatically and opens normally.

## v0.2.40

- **More room to work.** On large screens Fig POS now uses the full width, so tables, dashboards and settings have more space.

## v0.2.39

- **Crashes are reported automatically.** If Fig POS hits an unexpected error, it now sends a crash report before closing so the team can fix it faster.

## v0.2.38

- **A smoother Fig POS.** This update includes behind the scenes reliability and performance improvements.

## v0.2.37

- **Start your free trial in one click.** New installs no longer need an activation code. Complete setup, connect to the internet once, and Fig POS registers your shop and starts the 14 day trial automatically.

## v0.2.36

- **Pay right inside Fig POS.** The renewal window is now a complete payment screen with your QR, account, payment methods and transaction form. Submit once and the window unlocks as soon as your payment is approved.
- **Pay by QR.** Upload your payment QR once in Settings, Pricing and payments. It appears on the shop payment window and inside Fig POS, so customers can scan and pay in seconds.
- **A friendly trial inside Fig POS.** Fig POS shows a clear banner with the exact end date, end time and live countdown, so you always know how many days, hours and minutes are left. New installs require an activation code before they can be used.
- **License history you can trust.** Settings, License shows whether the shop is on trial, active, free or expired, the purchase date, last payment date, time remaining and every recorded payment.
- **Payments you can verify in seconds.** Shop owners send JazzCash, Easypaisa or bank details straight from their portal. Approve a payment and Fig adds the new days automatically, issues a fresh license key and unlocks the shop.
- **14 day trials that sell themselves.** Every new shop starts with a clear 14 day trial, sees the exact end date and time, and gets a friendly renewal screen when it ends. Blocked shops see a support message instead of a payment screen.

## v0.2.35

- **Start fresh whenever you need.** A new Reset data page in Settings lets you clear your shop and begin again with a clean slate. Tick the things you want to remove, such as sales and purchases, products and stock, customers and suppliers, reservations, purchase orders, money records or old logs, then confirm once. Your staff accounts, shop details, license, bank accounts, brands, categories, colors and cities always stay, so you never have to set up all over again.

- **Add a new product or supplier right inside Purchases.** No more jumping to Products or Contacts while a customer is waiting. Next to the Product picker there is a New button that opens the full product form, and next to the vendor picker a New button opens the contact form already set to vendor. Save once and the new item is selected for this purchase automatically, so you can keep going without losing your work.
- **Duplicate a product in one tap.** New in the Products list: hit the copy icon on any product to open a fresh copy with every detail already filled in, including photos, specs, prices and category. Change just the storage, color or carrier you need and save. Your new product gets its own SKU automatically, so adding similar phones is now a few seconds of work.
- **Dark mode is here.** Your whole shop can now switch to a calm, eye friendly dark look in one tap. Every colour theme gets a matching dark version, so late night closing, early morning opening and long shifts are easier on your eyes while your bills and receipts still print bright and clean on paper. Find it in Settings, Theme, then choose Light, Dark or Auto to follow your PC.
- **Import and export now cover your whole product.** Your product CSV carries every detail you see in the app: category and subcategory, carrier, SKU, barcode, image, specs, sell and cost prices, retail price and low stock alert level. Export your products, edit them in Excel, then import them back. Subcategories stay under their parent category and images, specs and stock alerts come back exactly as they were. Find it on the Products page under Import and Export.
- **Dealer rebates for price drops are here.** When a supplier drops the price on a phone you already bought, get the difference back for every unit still sitting in your shop. Pick the product, type the new price, then scan the IMEIs you still own and Fig POS works out exactly what the dealer owes you. Receive it as cash, into a bank account or onto the dealer's account, and your phone's cost updates on its own so every future sale shows the real profit. Find it in the sidebar under Rebate, and change or void any rebate later in one tap.

## v0.2.34

## v0.2.33


## v0.2.32

- **Profit by subcategory is here.** Your profit report now has a dedicated By subcategory view alongside By category, By brand and By model. Category shows the parent totals while Subcategory shows each child with its parent name, revenue, cost, profit and margin so you can see exactly which subcategory drives your profit.
- **A smarter profit report.** Your profit breakdown now has three clean views: by category, by brand and by model, so you can switch between them with a tap. Every view shows revenue, cost, profit and margin side by side, and the new category view also prints on your A4 and thermal reports. Know exactly what makes you money at a glance.
- **A cleaner Sales list.** The overview numbers have moved out of your Sales list and live on the dedicated Sales overview screen instead. Now the Sales list is all about every sale, one clean row at a time, so you can scan transactions without the summary getting in the way. The full picture revenue, items, discounts and breakdowns is always one tap away in Reports, Sales.

## v0.2.31



## v0.2.30

- **Your used phones now have their own price.** Turn on Add sale and cost while purchasing in Settings or right when you create a Used phone. When you buy Used stock you now enter cost and sale per IMEI, each phone remembers its own prices, and POS always sells that exact phone at its own sale price so profit is always correct. Equal price is allowed, less than cost is blocked before the IMEI window opens.
- **Used phones are simpler to create.** Retail price is gone for Used phones and when per phone pricing is on, catalog cost and sale disappear too. Prices are set per phone at purchase, exactly how your shop works.
- **Tables that finally breathe.** Cost and Sale are now separate columns, Grade has its own column, and every table across POS, Purchases, Sale Returns, Purchase Returns and Purchase Orders is tighter with compact inputs. Discount shows % and Rs in neat fixed boxes with less padding so you see the numbers at a glance.
- **Inventory now shows each phone's own sale price.** The Inventory page, Inventory List report and its A4 and thermal prints now use the per phone sale price you entered at purchase. A product with different prices shows its range correctly, and totals for sell value are now exact.

## v0.2.29



## v0.2.28

- **Your whole inventory, one beautiful report.** A brand new Inventory List report shows every phone and accessory you stock with IMEIs, categories, quantities, colors, status and values. Search instantly by product or IMEI, filter like a pro and see total quantity and amount at the bottom of the table. Print a clean A4 copy in one tap. Find it in Reports, Inventory list.
- **Beautiful report charts are here.** Sales, Purchases, Profit and Expenses reports now show a smooth, modern trend graph instead of plain bars. Hover any day to see the exact amount, and read your business at a glance. Open Reports to see the difference.
- **No more zero cost surprises.** Purchases and Purchase Orders now ask for a real cost price before an item can be added, and new products need a proper sell price and cost price. Your books stay accurate from the very first rupee.
- **A cleaner cart for single phones.** When you add just one phone on POS, Purchases, Sale Returns, Purchase Returns, Purchase Orders or Reservations, the group row now stays simple with only the product name. Add a second unit of the same model and quantity, price and total appear instantly. Less clutter at the counter and the numbers you need exactly when you need them.

## v0.2.26

- **Receipts that show the deal.** Discounts now print right on your receipts and invoices, with the original price struck through, the discount amount and the percentage for both single items and the whole bill. No discount means no clutter, exactly as before.
- **Payments that behave when bills hit zero.** Full discount sales no longer lock the payment boxes or demand a payment amount. Charge a free sale in one tap.
- **Add items back to back without the cleanup.** After you tap Add on POS, Sale Returns, Purchases, Purchase Returns and Purchase Orders, the quantity, price and product pickers reset themselves so you are instantly ready for the next item. Faster counters, fewer mistakes.

## v0.2.25

- **Add items back to back without the cleanup.** After you tap Add on POS, Sale Returns, Purchases, Purchase Returns and Purchase Orders, the quantity, price and product pickers reset themselves so you are instantly ready for the next item. Faster counters, fewer mistakes.

## v0.2.24

- **Meet the Used Phone Vendor contact type.** Now you can keep your used phone suppliers and walk in sellers separate from regular vendors. Pick Used phone vendor when adding a contact and they appear everywhere you buy used stock, with their own clear label on every list so your contacts stay organized at a glance.
- **Sell below cost with confidence.** The POS now warns you clearly when a price drops under purchase cost, and one tap lets you proceed anyway. No more blocked sales when a deal calls for it.
- **Contact ledger that always adds up.** Opening balance is now included, so picking Today or any period shows the true closing balance carried forward from all history.
- **Dashboard opens on Today.** Your numbers are ready for right now the moment you land.
- **Clearer Debit and Credit on contacts.** Credit sales and payments now always show up in the right column so you can see exactly who owes what.

## v0.2.23



## v0.2.22


## v0.2.21

- **Your POS and Reservations tables are now smoother and perfectly matched.** Both lists live inside a clean white card with fixed height so only the rows scroll while headers stay put. Same widths, same hover and the same polished look everywhere so switching between selling and reserving feels seamless.
- **Edit accessory quantity right in the cart.** For chargers, cases and other non phone items you can now tap the Qty box directly in POS and Reservations. The field is grey for clarity with smart stock checks so you never oversell.
- **Cleaner purchase returns.** Stock counts no longer clutter the accessory picker so finding the right item is faster and the list stays tidy.
- **Search that actually finds what you scanned.** Tap any product in global search and your Products page opens already filtered to that exact model. Scan a barcode and you land on the product name not a blank page. Try it now from the top search bar with any product like RONIN R 4025.
- **Smarter Contacts from search too.** Jumping to a contact from global search now opens your contacts already filtered to that name or phone so you find them instantly.
- **Reliable installs for every shop.** Fresh installs and updates now build the database perfectly every time so new PCs set up without hiccups.

## v0.2.20

- **Carrier is now a real product choice.** PTA, Non PTA and SIM Locked are now separate products with their own prices. New phones default to PTA, Used phones ask you to pick Carrier at creation, and Category and Carrier sit together in one clean row. Phones always have a barcode and stock, profit and search now group correctly by carrier so your reports stay true. Purchases pick the exact carrier product so you never mix prices again.
- **Smoother purchase lists and product creation.** Creating phones is clearer, buying used is faster, and barcodes are handled automatically for phones while accessories keep the handy toggle.

## v0.2.19

## v0.2.18

- **Print stays where you expect.** Vouchers and Expenses now open right in Print Studio inside the app. No more popping out to the browser. Preview, pick your format and print without leaving your flow.
- **Scanning stays smooth even at high speed.** Hardware scanners can now blast IMEIs in without lag. Purchases, POS, Reservations and Returns all use faster lookups so a burst of 15 digit codes feels instant, even with 100 units on screen.
- **Smarter inputs for busy counters.** IMEI fields now update one row at a time with instant valid counts, so scanning fast never freezes the list.

## v0.2.17



## v0.2.16

- **Your inventory now has a full ledger.** Tap any product name in Inventory and see its complete story. Every purchase, sale and return plus every IMEI with status, all in one sheet. Works for both phones and accessories. No more hunting through transactions.
- **Cleaner one click installer.** The setup now installs straight away with no license page to click through. Double click and it is done.
- **Purchase returns finally show barcodes.** Accessories now display their barcode right in the search list and in your cart, so you can verify the exact item before returning. Phones still show IMEI as before.
- **Smarter payment messages.** Reservations and POS no longer say Fully paid when your cart is empty. The message only appears when there is a real total and it is actually settled.
- **Updates now speak your language.** No internet shows a friendly check your Wi-Fi message with guidance, instead of a raw error code. Slow connection hints stay as before.

## v0.2.15

- **Reservations now work exactly like sales.** Every reservation advance can be split across Cash, Card, Bank and Credit just like a sale, with Fill buttons and bank picker in the upper Payment card and a clean total below. The reservation screen now matches POS spacing, inputs and panels perfectly.
- **Your advance is never just cash anymore.** Pay a reservation with Card or Bank and it is recorded as Card or Bank, not lumped as Cash. Reports, ledgers and the POS payment panel show the real method.
- **Card fees follow the card.** If an advance was paid by Card, the card fee is included when you complete the sale, so your totals and profits stay correct.
- **POS shows your advance beautifully.** When you load a reservation at the counter, you will see the advance amount right next to each payment field and a clear Fully paid message when nothing is due. No extra Bank button when the bill is already settled and every field resizes neatly without jumping.

## v0.2.14

- **Faster scanning that never slows you down. Press Enter and your IMEI and barcode field clears instantly whether the item was found, out of stock or not found, so you can scan the next phone right away.**
- **Alerts you will always see. Stock and price warnings now float beautifully above every menu and search list, never hidden behind a dropdown.**
- **Sound that stays with you all day. Success and tap sounds now play reliably even after hours in the browser or waking your PC, so every scan feels confirmed.**

## v0.2.13

- **One tap adding for accessories. Turn on Quick Add in Settings and your POS picker adds accessories straight to the cart. No quantity or price typing, with instant stock checks so you never oversell.**
- **Smarter print and search. Global search now finds products, sales, purchases and contacts faster with quick actions like Modify and Print, and Print Studio and purchase views stay polished and fast.**
- **Cleaner settings and finer controls. New per document auto print controls and print defaults keep every slip exactly how your shop likes it.**

## v0.2.12



## v0.2.11

- **A fresh sign in that sells your shop. Your login now shows a dark feature wall with your shop name, tagline and six clear cards for Sale Invoice, Inventory, Contacts, Purchases, Money and Reports. Clean, premium and fast on every screen.**
- **Print Studio opens exactly where you need it. Links to sales, purchases, reservations or reports now land on the right document and stay selected when you switch types, so your receipt is always ready to print without hunting.**
- **Cleaner alerts that look premium. Your success, error and info messages now appear as beautiful white cards with clear icons and a dismiss button, easy to read on mobile and desktop without blocking your work.**

## v0.2.10

- **Automatic print you control. Turn on automatic print for each document in Settings Automatic print and your sale, purchase, sale return, purchase return, orders, reservations and vouchers will print the moment you save. No extra clicks, perfect for busy counters.**
- **Beautiful slips for reservations and consignments. Reservations and consignments now have real 58, 80 and A4 print layouts with barcodes and shop details. Find them in Print Studio and print from the slip itself. Switching documents in Print Studio no longer shows wrong not found messages.**
- **A calmer POS at the counter. After a sale the screen clears and shows a clean receipt just like sale returns, so the cart never stays behind. Dropdowns are now crisp white on light backgrounds and the payment panel fits without overflow.**
- **Reservations feel like POS. Hold at Shop and Consignment now use the same modern split layout with a compact payment side panel, so your whole shop works the same way.**

## v0.2.9

- **Your POS just got faster and smarter. Search now finds products instantly, pick date and time for every sale and return, and see your last sale hint while adding items so you price with confidence. Save with Ctrl plus Enter and print right after sale without extra clicks.**
- **Purchases and returns rebuilt for busy shops. New layouts for purchases, purchase orders, sale returns and purchase returns give you grouped item tables, clear payment breakdowns with Fill buttons, and instant barcode checks. Pick any product and add stock in one smooth flow.**
- **Sharper every day tools. Global search now jumps to products, sales, purchases and contacts with smart actions like Modify or Print, the calendar handles date and time beautifully, and inventory and print views stay clean in your chosen theme.**

## v0.2.8

- **Updates are now truly one click. Hit Download and watch a smooth progress bar finish the job, no Next buttons or prompts. Your app downloads only the changed parts so updates are much faster and use less internet. The installer runs automatically and restarts Fig POS for you.**
- **Faster smarter updates plus a cleaner install. Differential downloads mean only a few MB instead of the full app, and the installer now updates in place without asking you to confirm. You get a clear Installing message and the app comes back ready.**

## v0.2.7

- **Test release to verify your auto update flow end to end. This is a safe check to make sure download, install and restart work perfectly on your shop PC. Just update as usual and your app will restart on the latest version.**

## v0.2.6

- **Your update install now feels beautiful and clear. Watch progress live with a smooth ring, a big percentage and friendly status messages like Copying files and Almost done so you always know your update is moving forward. The new progress bar makes waiting calm and confident.**
- **A simpler updates screen. We removed extra clutter so checking for updates is faster and easier. Just see your version, check for updates and install with one clear action.**

## v0.2.5

- **Dashboard charts now match your theme. Pick any look in Settings, Appearance and your graphs and pie charts recolor instantly to match. Your dashboard finally feels like one beautiful, coordinated app.**
- **Meet the new layout. One switch now transforms your whole app: the dashboard, help and a brand new compact sidebar that expands when you hover it, giving your work more room on screen. Try it in Settings, Appearance. Classic remains your default.**
- **A cleaner updates screen. Recent releases now only show a Download button when it makes sense. Your installed version is clearly marked so there is no confusion about what you are running.**

## v0.2.4

- **Updates just work. Even older installs can now find new versions reliably. Your app will check correctly every time and download only what changed. No more missing update info.**

## v0.2.3

- **Tidier new layouts. Extra Beta banners are gone from Dashboard and Help. Your new designs now feel calmer and more focused while Classic stays your default.**
- **Updates screen tidied. Recent releases are back so you can see what is new, without extra links cluttering the view.**

## v0.2.2

- **Meet your new Help centre. Modern, fast and easy to search. It matches the new dashboard style with a dark hero, quick links and a clean bento layout. Try it in Settings, Appearance, Beta. Classic stays your default.**
- **Smoother and more reliable. Downloads and settings now load without blocked connections or repeated sign in prompts. Your layout choice stays saved and updates check faster.**
- **Copy errors with one tap. When an update fails you will see a Copy error button. Tap to copy the full details and share with support on WhatsApp for faster help.**

## v0.2.1

- **Lightning fast updates are here. Your app now updates in seconds with smart downloads. You will see live download speed and a clear Installing window so you always know your PC is updating. Plus the app download is now much smaller and installs faster.**
- **Cleaner dashboard. The layout switch is now only in Settings, Appearance, Beta for a tidy header. Classic stays your default while you explore the new design. Try the modern bento dashboard built for speed.**

## v0.2.0

- **Dashboard layout switch (Classic ↔ New Beta) — testing on dashboard only** — `frontend/lib/dashboard-layout-context.tsx:14` + `frontend/lib/constants/layouts.ts:1` add `DashboardLayoutProvider` (persisted to `localStorage fig.dashboardLayout` + `GET/PUT /api/settings/dashboard-layout` `backend/endpoints/settings/service.ts:30` `app.dashboardLayout`). `frontend/components/dashboard/layouts/classic-dashboard.tsx:40` keeps the original dashboard untouched; `frontend/components/dashboard/layouts/new-dashboard.tsx:79` is an entirely new design — dark hero header with `GlobalSearch` + `PeriodPicker`, 4 `HeroStat` cards, 12-column bento grid (`Cash flow` / `Reservations & Value` / `StockPtaWidget` left · full `SalesTrendWidget` centre · `PaymentsWidget`+`NewUsedWidget` right) plus 3-col product/category/seller rows. Toggle via pill `Classic / New · Beta` at the top of `frontend/app/(app)/dashboard/page.tsx:13` or `Settings → Appearance (Beta)` `frontend/components/settings/settings-sidebar.tsx:48` / `frontend/app/(app)/settings/page.tsx:972` — Classic stays default, New is opt-in. Full rollout to all pages coming later.

## v0.1.101

- **Separate updater window with silent auto-install** — `desktop/main.js:1080` `/318` `installUpdate()` now spawns a detached updater (`--updater` + `desktop/updater.html` / `desktop/updater-preload.js`) instead of a card inside the main process. Updater shows `Installing vX…` with spinner, runs `installer /S --force-run` hidden and relaunches the app — visible progress, zero clicks. `desktop/electron-builder.yml:9` now bundles updater files.

## v0.1.100

- **Update notes now render as formatted text with markdown** — `frontend/components/settings/update-tab.tsx:114` showed `releaseNotes` raw in a `max-h-48 overflow-auto whitespace-pre-wrap` scroll box so `**bold**`/`code` appeared literally. Now `ReleaseNotes` parses markdown (`**bold**` → bold, `` `code` `` → code badge, `-` → bullet list) in a normal flow `rounded-2xl py-3` block. `desktop/about.html:433` `setNotes()` updated similarly — no `pre-wrap`/`max-height` scroll, proper `<ul>`/`<code>` rendering.

## v0.1.99

- **Contact & Support expanded + Security & Encryption** — `frontend/lib/constants/help.ts:1` adds new `security` Help section (`frontend/app/(app)/help/page.tsx:710`) covering **Local security** (PIN + brute-force lockouts, role isolation, offline DB under `%APPDATA%`, audit log), **Online security** (TLS/HTTPS, JWT, server-side RBAC, rate-limiting) and **Encrypted Database (USB key)** (`Settings → Backup & restore → Encryption`): AES-256 at rest with key file `fig-encryption.key` on a USB you keep — required for every future migration/restore, cannot be recovered without it. Adds History timeline and updates `Contact & Support` with support hours (Mon–Sat 10am–8pm PKT), response SLAs, what's covered and quick-checks before contacting.
- **Update now shows installer window instead of silent close** — `desktop/main.js:318` `installUpdate()` previously ran `installer /S --force-run` silently with `detached` spawn, so the app quit and nothing appeared. Now spawns the installer **visible** (`spawn(installer, [], detached)`) so you see the NSIS progress wizard after the `Installing vX…` card instead of a silent background close.

## v0.1.98

- **Maintenance release** — internal housekeeping and stability improvements. No breaking changes.

## v0.1.97

- **OTA update no longer leaves app closed after restart** — `desktop/main.js:318` `installUpdate()` used `exec` without `detached` and quit after 600ms, so the silent NSIS installer was killed before it could overwrite locked files and `runAfterFinish` never fired in `/S` mode (app stayed closed on “Updating…” card). Now spawns a detached helper `.bat` that waits for Electron to exit, runs `installer /S /wait`, then `start` relaunches `app.getPath("exe")` and self-deletes. Shows error dialog if installer missing.
- **Windows controls no longer have white box behind them** — `desktop/main.js:1006` `titleBarOverlay: true` defaulted to white overlay behind min/max/close, contrasting with `#f6f5f2` window. Now `titleBarOverlay:{color:"#f6f5f2", symbolColor:"#1c1916", height:32}` blends with app background.

## v0.1.96

- **Maintenance release** — internal housekeeping and stability improvements. No breaking changes.
