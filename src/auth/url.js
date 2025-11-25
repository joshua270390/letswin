const BaseUrl = "https://letswinsports.io/service/api/v2";

// const adminBaseUrl = "/api/v1/admin";
// const paymentBaseUrl = "/api/v1/payment";

export const endpoints = {
    //dashboad
    listCountry: `${BaseUrl}/users/cricket-list-countries `,
    listLeague : `${BaseUrl}/users/website/cricket-list-tournament`,
    listMatches : `${BaseUrl}/users/website/cricket-list-matches`,
    todayLiveMatches :`${BaseUrl}/users/website/today-cricket-live-matches`,
    cricketSocketMatches :`${BaseUrl}/users/website/cricket-live-score`,
    cricketTableData:`${BaseUrl}/users/website/cricket-live-matches-players`,
    cricketTableData:`${BaseUrl}/users/website/cricket-live-matches-players`,
    highLightsData:`${BaseUrl}/users/website/cricket-finished-matches`,
    //uploadimage
    listFBCountry: `${BaseUrl}/users/website/football-list-countries`,
    listFBLeague : `${BaseUrl}/users/website/football-list-tournament-with-matches`,
    todayFBLiveMatches :`${BaseUrl}/users/website/football-current-matches`,
    listFBMatches : `${BaseUrl}/users/website/football-list-matches`,
    footBallSocketMatches :`${BaseUrl}/users/website/football-realtime-data-matches`,
};
