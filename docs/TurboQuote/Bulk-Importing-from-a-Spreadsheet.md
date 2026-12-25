---
title: Bulk Importing from a Spreadsheet
sidebar_position: 3
description: Bulk import products, companies, contacts, and bundles into TurboQuote from CSV or XLSX with column mapping, validation, and error reports.
keywords:
  - turboquote
  - bulk import
  - spreadsheet import
  - csv import
  - xlsx import
  - import products
  - import companies
  - import contacts
  - product catalog
  - price book
  - TurboDocx
---

# Bulk Importing from a Spreadsheet

Load products, companies, contacts, bundles, price books or categories from one CSV or Excel file instead of typing them in one at a time. Every row is checked before anything is created.

<div className="dx-meta">

- **About 5 minutes**
- You need: a `.csv` or `.xlsx` file with up to 500 rows
- For bundles and price books: the products they use, already in your catalog

</div>

<span id="what-youll-accomplish"></span>

## What You Can Import

Each record type has its own **Import** button, on its own page:

| Record type | Where to find it |
| --- | --- |
| **Products** | **TurboQuote** > **Catalog** > **Products** |
| **Bundles** | **TurboQuote** > **Catalog** > **Bundles** |
| **Price books** | **TurboQuote** > **Catalog** > **Price books** |
| **Companies**, with their contacts | **TurboQuote** > **Companies** |
| **Contacts** | A company's page, under its contacts |
| **Categories** | **TurboQuote** > **Categories** (admins only) |

If the list is still empty, the button says **Import from a spreadsheet**.

![The Products page with the import button highlighted in the top right corner](/img/turboquote_bulk_import/01_products_import_button.png)

## How Records Link Together

Records connect through the names and codes you already use:

- **Products** name their category. If it doesn't exist yet, it is created for you.
- **Bundles** and **price books** point at products by their **SKU**, so import your products first.
- **Companies** carry their contacts on the same rows.
- **Contacts** go to the company whose page you are on, so there is no company column to fill in.

## Step 1: Upload Your File

These steps use products as the example. The other record types work the same way, with [different columns](#column-reference).

1. In the left menu, under **TurboQuote**, open **Catalog**, then click **Products**.
2. In the top right corner, click **Import**.
3. In the **What the file needs** box, click **Download template**. You get a CSV with the right column headers and an example row. Fill it in with your own data.
4. Drop your file on the upload area, or click it to choose one.
5. If your Excel file has several sheets, pick the one to use.
6. Check the preview, then click **Continue**.

![The upload step with the drop area highlighted, below the box that lists the required and optional columns](/img/turboquote_bulk_import/02_upload_step.png)

A file with more than 500 rows is rejected before anything is created, with a message like "Spreadsheet contains 750 rows, which exceeds the maximum of 500." Split it and import each part. Write dates as `YYYY-MM-DD`.

## Step 2: Match Your Columns {#step-2-map-your-columns}

1. Check which column each field uses. If you started from the template, they are all matched already.
2. To change one, pick another column, or choose **Don't import** for an optional field.
3. Click **Continue**.

Fields with an asterisk are required. Optional fields you leave out get a default where there is one: for example, the currency becomes USD.

Common names are matched for you, whatever the capitals, spaces or underscores. `Product Name`, `product_name` and `PRODUCTNAME` all work.

![The column matching step with the required fields highlighted, each matched to a spreadsheet column](/img/turboquote_bulk_import/03_map_columns.png)

## Step 3: Review and Import

Nothing has been created yet. Your rows are sorted into three groups:

- **Import as-is**: the row is fine.
- **Import with changes**: the row is imported, but a value was cleared or lowered. For example, a cost that isn't a number is removed.
- **Won't import**: the row is skipped because a required value is missing or wrong. For example, a product has no name.

1. Open a group to see its row numbers and the reason for each.
2. Click the import button at the bottom right. It shows how many will be imported, such as **Import 4 rows**.
3. When the import finishes, click **Done**.

![The review step with the three groups of rows and the import button for 4 rows highlighted](/img/turboquote_bulk_import/04_review_import.png)

Missing categories are created first, then your records.

<span id="adjustments-and-error-reports"></span>

**Fix what needs fixing.** Two downloads tell you what to clean up. You can get them before or after you import:

- **Download changes** lists every row imported with changes, and what was changed.
- **Download errors** lists every row that isn't imported, and why. Fix those rows and upload only them.

:::note
Most bad optional values are cleared and the row is still imported. These are the exceptions, and they stop the whole record: a bundle's currency or bundle discount, a price book's `discount_percent`, and a company's `company_email`. Leave them blank if you aren't sure.
:::

## Example: Importing Companies and Contacts

A company can use several rows, one for each contact. Rows with the same company name become one company.

1. In the left menu, under **TurboQuote**, click **Companies**, then **Import**.

   ![The Companies page with the import button highlighted in the top right corner](/img/turboquote_bulk_import/05_companies_import_button.png)

2. Upload your file and match the columns. Company fields, such as phone and city, are listed apart from contact fields, such as name and email.

   ![The column matching step with the company fields and the contact fields highlighted as two groups](/img/turboquote_bulk_import/06_companies_map.png)

3. Check the count. It counts companies, not rows. Here, three rows (two contacts at one company, one at another) become two companies, so the button says **Import 2 companies**.

   ![The review step showing that 2 of 2 will import, with the import button for 2 companies highlighted](/img/turboquote_bulk_import/07_companies_review.png)

## Column Reference

You only need this if you build a spreadsheet by hand. With **Download template**, your headers already match.

Headers match whatever the capitals, spaces or underscores. You can leave out anything marked optional. For yes or no columns, `true`, `yes` and `1` mean yes. Anything else you type means no.

### Products {#products-turboquote--products}

| Column | Required? | Example | Notes |
| --- | --- | --- | --- |
| `product_name` | **Required** | Example Product | Also accepts `product`, `name`. |
| `billing_frequency` | **Required** | monthly | One of `monthly`, `quarterly`, `annual`, `one-time`. |
| `list_price` | **Required** | 99.00 | Number, 0 or greater. |
| `category` | **Required** | Software Licenses | Category name. Created automatically if it does not exist. |
| `sku` | Optional | SKU-001 | |
| `description` | Optional | Product description | |
| `internal_notes` | Optional | Internal note | Not shown to customers. |
| `cost` | Optional | 50.00 | Number, 0 or greater. Cleared if invalid. |
| `min_order_qty` | Optional | 1 | Whole number, 1 or greater. Defaults to 1. |
| `currency` | Optional | USD | One of `USD`, `EUR`, `GBP`, `CAD`, `INR`, `AUD`. Defaults to USD. |
| `show_in_catalog` | Optional | true | Defaults to true. |

### Bundles {#bundles-turboquote--bundles}

Bundle columns (repeat the same values on every row of the bundle):

| Column | Required? | Example | Notes |
| --- | --- | --- | --- |
| `bundle_name` | **Required** | Starter Pack | Also accepts `bundle`, `name`. Groups the rows of one bundle. |
| `category` | **Required** | Bundles | Created automatically if it does not exist. |
| `description` | Optional | Everything to get started | |
| `bundle_sku` | Optional | BNDL-01 | |
| `bundle_discount_type` | Optional | percent | `percent` or `amount`. The bundle fails if invalid. |
| `bundle_discount_percent` | Optional | 10 | 0 to 100. Used when the type is `percent`. The bundle fails if invalid. |
| `bundle_discount_amount` | Optional | 50 | Used when the type is `amount`. The bundle fails if invalid. |
| `currency` | Optional | USD | One of `USD`, `EUR`, `GBP`, `CAD`, `INR`, `AUD`. Defaults to USD. The bundle fails if invalid. |
| `show_items_to_end_user` | Optional | false | Defaults to false. |
| `show_in_catalog` | Optional | true | Defaults to true. |
| `sync_with_products` | Optional | false | Defaults to false. |

Item columns (one row for each item in the bundle):

| Column | Required? | Example | Notes |
| --- | --- | --- | --- |
| `product_sku` | **Required** for an item | SKU-001 | SKU of an existing product. Also accepts `product`. A row without it adds no item. |
| `item_unit_price` | **Required** for an item | 99.00 | Number, 0 or greater. |
| `item_billing_frequency` | **Required** for an item | monthly | One of `monthly`, `quarterly`, `annual`, `one-time`. |
| `item_quantity` | Optional | 1 | Whole number. Defaults to 1. |
| `item_discount_type` | Optional | percent | `percent` or `amount`. |
| `item_discount_percent` | Optional | 5 | 0 to 100. |
| `item_discount_amount` | Optional | 10 | Lowered to the unit price if it is higher. |
| `item_cost` | Optional | 40.00 | |

### Price Books {#price-books-turboquote--price-books}

Price book columns (repeat the same values on every row of the price book):

| Column | Required? | Example | Notes |
| --- | --- | --- | --- |
| `price_book_name` | **Required** | Q1 Enterprise | Also accepts `price_book`, `name`. Groups the rows of one price book. |
| `category` | **Required** | Enterprise | Price book category. Also accepts `type`. Created automatically if it does not exist. |
| `valid_from` | **Required** | 2026-01-01 | `YYYY-MM-DD`. |
| `description` | Optional | First quarter rates | |
| `discount_percent` | Optional | 10 | 0 to 100. Defaults to 0. The price book fails if invalid. |
| `valid_to` | Optional | 2026-12-31 | `YYYY-MM-DD`. Must be in the future and after `valid_from`, or it is cleared. |
| `is_default` | Optional | false | Defaults to false. |
| `offer_on_quotes` | Optional | true | Also accepts `show_in_quote_builder`. Defaults to true. |

Product override columns (one row for each product):

| Column | Required? | Example | Notes |
| --- | --- | --- | --- |
| `product_sku` | **Required** for an override | SKU-001 | SKU of an existing product. Also accepts `product`. |
| `product_discount_type` | Optional | percent | `percent` or `amount`. |
| `product_discount_percent` | Optional | 15 | |
| `product_discount_amount` | Optional | 20 | Lowered to the list price if it is higher. |

### Categories {#categories-turboquote--categories}

| Column | Required? | Example | Notes |
| --- | --- | --- | --- |
| `category_name` | **Required** | Software Licenses | Also accepts `name`, `category`. If a name is in the file twice, only the first row is imported. |

The type isn't a column. It comes from the tab you are on: **Products**, **Bundles**, **Price books** or **Industries**. Open the right tab before you click **Import**.

### Companies {#companies-turboquote--companies}

Company columns (repeat the same values on every row of the company):

| Column | Required? | Example | Notes |
| --- | --- | --- | --- |
| `company_name` | **Required** | Acme Corp | Also accepts `company`, `name`. Groups the rows of one company. |
| `company_email` | Optional | info@acme.com | The company fails if invalid. |
| `phone` | Optional | +1 555-123-4567 | |
| `city` | Optional | New York | |
| `state` | Optional | NY | Also accepts `province`. |
| `country` | Optional | United States | |
| `industry` | Optional | Technology | Must be an existing industry name, or it is cleared. |

Contact columns (one row for each contact; each company needs at least one):

| Column | Required? | Example | Notes |
| --- | --- | --- | --- |
| `contact_name` | **Required** | Jane Smith | |
| `contact_email` | **Required** | jane.smith@acme.com | |
| `contact_phone` | Optional | +1 555-987-6543 | |
| `contact_title` | Optional | VP of Sales | Also accepts `role`, `position`. |

### Contacts {#contacts-a-companys-contacts-page}

| Column | Required? | Example | Notes |
| --- | --- | --- | --- |
| `contact_name` | **Required** | Jane Smith | Also accepts `name`. |
| `contact_email` | **Required** | jane.smith@example.com | |
| `contact_phone` | Optional | +1 555-123-4567 | Also accepts `tel`. |
| `contact_title` | Optional | VP of Sales | Also accepts `role`, `position`. |

Don't add a company name or ID column. Every row is added to the company whose page you opened.

## Grouped Records (Companies, Bundles, Price Books)

These records can use several rows:

- **A company** with several contacts: one row for each contact.
- **A bundle** with several items: one row for each item.
- **A price book** with several product overrides: one row for each product.

Repeat the record's own values, such as the industry or the discount, on each of its rows. Only the contact, item or product columns may differ. If two rows disagree, the import flags a conflict and doesn't create that record.

:::note
Categories are created for you, but company **industries** are not. Create them first: on the **Categories** page, open the **Industries** tab and click **Import**.
:::

## Referencing Products by SKU (Bundles and Price Books)

Put the product's **SKU**, as shown in your catalog, in the `product_sku` column.

- **One match**: that product is used.
- **Several products share the SKU**: the one created first is used. The row is listed under **import with changes** so you can check it.
- **No match**: only that item or override is left out. The rest of the bundle or price book is still imported.

## Tips and Limits

- One import takes up to **500 rows**.
- **Product images** can't be imported. Add them to each product afterward.

## Related

- [Adding a New Product](./Adding-a-New-Product.md)
- [Creating a New Quote](./Creating-a-New-Quote.md)
