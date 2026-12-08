# Memorize Bible Verses API Server

Node.js Express server that wraps [API.Bible](https://api.bible/). This server acts as a thin wrapper for API.Bible and exposes a subset of endpoints for client-side applications.

## API Features

- Find verses using a verse reference (e.g., John 3:16-17)
- Cache API results in memory
- Validate API input
- Built for a client-side apps to consume
  - Keeps the API key private on the server-side
  - Uses an Application-User-Id request header to authenticate client-side apps

## Before You Code

Create an [API.Bible developer account](https://docs.api.bible/getting-started/setup-an-account) and request an API key.

## Running Locally

1. Clone the repository by running the following command in your terminal:
   ```
   git clone https://github.com/CodingForChrist/memorize-bible-verses-api-server.git
   ```
2. Create a `.env` file based on the `.env.example` file at the root of this repository:
   ```bash
   cd memorize-bible-verses-api-server
   cp .env.example .env
   ```
3. Install dependencies and start the server:
   ```bash
   npm install
   npm start
   ```

## API Bible Endpoints

This server wraps the following API endpoints provided by API.Bible:

1. [List Bibles](https://api.bible/api-reference#tag/bibles/GET/bibles)

   Here's an example API call that gets the details for two Bible IDs:

   ```bash
   curl http://localhost:4000/api/v1/bibles --request POST \
   --data '{"language": "eng", "ids": ["de4e12af7f28f599-02", "32664dc3288a28df-02"], "includeFullDetails": true}' \
   --header "Content-Type: application/json" \
   --header "Application-User-Id: <YOUR_APP_USER_ID>"
   ```

2. [List Books](https://api.bible/api-reference#tag/books/GET/bibles/{bibleId}/books)

   Here's an example API call to get the books of the bible for the World English Bible translation:

   ```bash
   curl http://localhost:4000/api/v1/bibles/32664dc3288a28df-02/books --request POST \
   --data '{"includeChapters": true}' \
   --header "Content-Type: application/json" \
   --header "Application-User-Id: <YOUR_APP_USER_ID>"
   ```

3. [List Chapters](https://api.bible/api-reference#tag/chapters/GET/bibles/{bibleId}/books/{bookId}/chapters)

   Here's an example API call to get the chapters in the book of Genesis for the World English Bible translation:

   ```bash
   curl http://localhost:4000/api/v1/bibles/32664dc3288a28df-02/books/GEN/chapters --request POST \
   --header "Content-Type: application/json" \
   --header "Application-User-Id: <YOUR_APP_USER_ID>"
   ```

4. [List Verses](https://api.bible/api-reference#tag/verses/GET/bibles/{bibleId}/chapters/{chapterId}/verses)

   Here's an example API call to get the verses in Genesis chapter 1 for the World English Bible translation:

   ```bash
   curl http://localhost:4000/api/v1/bibles/32664dc3288a28df-02/chapters/GEN.1/verses --request POST \
   --header "Content-Type: application/json" \
   --header "Application-User-Id: <YOUR_APP_USER_ID>"
   ```

5. [Get Verse](https://api.bible/api-reference#tag/verses/GET/bibles/{bibleId}/verses/{verseId})

   This endpoint provides functionality to find a single bible verse by a verse reference. Here's an example API call to get the World English Bible version of Galatians 2:20:

   ```bash
   curl http://localhost:4000/api/v1/bibles/32664dc3288a28df-02/verses/verse-reference --request POST \
   --data '{"verseReference": "Galatians 2:20"}' \
   --header "Content-Type: application/json" \
   --header "Application-User-Id: <YOUR_APP_USER_ID>"
   ```

6. [Get Passage](https://api.bible/api-reference#tag/passages/GET/bibles/{bibleId}/passages/{passageId})

   This endpoint provides functionality to find a single bible verse or multiple bible verses by a verse reference. Here's an example API call to get the World English Bible version of Psalm 23:1-6:

   ```bash
   curl http://localhost:4000/api/v1/bibles/32664dc3288a28df-02/passages/verse-reference --request POST \
   --data '{"verseReference": "Psalm 23:1-6"}' \
   --header "Content-Type: application/json" \
   --header "Application-User-Id: <YOUR_APP_USER_ID>"
   ```

7. [Search](https://api.bible/api-reference#tag/search/GET/bibles/{bibleId}/search)

   Here's an example API call to search the World English Bible version for the phrase "make disciples of all nations":

   ```bash
   curl http://localhost:4000/api/v1/bibles/32664dc3288a28df-02/search --request POST \
   --data '{"query": "make disciples of all nations"}' \
   --header "Content-Type: application/json" \
   --header "Application-User-Id: <YOUR_APP_USER_ID>"
   ```

## Custom Endpoints

This server also provides custom endpoints for returning verse collections.

### Verse of the Day Endpoints

The verse of the day endpoint returns a bible verse based on the date passed in. For example, here's the verse of the day for January 1st using the World English Bible translation:

```bash
curl http://localhost:4000/api/v1/bibles/32664dc3288a28df-02/verse-of-the-day --request POST \
--data '{"date": "2026-01-01T11:00:00+05:00"}' \
--header "Content-Type: application/json" \
--header "Application-User-Id: <YOUR_APP_USER_ID>"
```

This verse-list endpoint will return the full list of verse references for each day of the year.

```bash
curl http://localhost:4000/api/v1/verse-of-the-day/verse-list --request POST \
--data '{"year": "2026"}' \
--header "Content-Type: application/json" \
--header "Application-User-Id: <YOUR_APP_USER_ID>"
```

### Awana Books Endpoint

The Awana books endpoint returns memory verses for the [Awana Club](https://clubs.awana.org/) books. For example, here are the memory verses for the [Agents of Grace book](https://store.awana.org/product/new-tt-mission-agents-of-grace-kids-handbook):

```bash
curl http://localhost:4000/api/v1/awana-books/tt-mission-agents-of-grace-kids-handbook --request POST \
--data '{"includeVerses": true}' \
--header "Content-Type: application/json" \
--header "Application-User-Id: memorize_bible_verses_web_app"
```
