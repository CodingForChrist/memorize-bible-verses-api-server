import { ApiBibleClient } from "./api-bible-client.ts";

const apiBibleClient = new ApiBibleClient();

export const listBibles = apiBibleClient.listBibles.bind(apiBibleClient);
export const listBooks = apiBibleClient.listBooks.bind(apiBibleClient);
export const listChapters = apiBibleClient.listChapters.bind(apiBibleClient);
export const listVerses = apiBibleClient.listVerses.bind(apiBibleClient);
export const getVerse = apiBibleClient.getVerse.bind(apiBibleClient);
export const getPassage = apiBibleClient.getPassage.bind(apiBibleClient);
export const searchForVerses =
  apiBibleClient.searchForVerses.bind(apiBibleClient);
