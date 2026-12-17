const watchlist = [
    {
        name: "Patrick Mahomes",
        position: "QB",
        team: "Kansas City Chiefs",
        points: 14,
        isInjured: false,
    },
    {
        name: "George Kittle",
        position: "TE",
        team: "San Francisco 49ers",
        points: 11,
        isInjured: false,
    },
    {
        name: "Christian McCaffrey",
        position: "RB",
        team: "San Francisco 49ers",
        points: 18,
        isInjured: false,
    },
];
console.log(watchlist[1].team);
console.log(`My watchlist has ${watchlist.length} players.`);
watchlist[0].points += 4;
watchlist.push({
    name: "Travis Kelce",
    position: "TE",
    team: "Kansas City Chiefs",
    points: 12,
    isInjured: false
});
console.log(watchlist);

const player = {
    name: "Patrick Mahomes",
    position: "QB",
    team: "Kansas City Chiefs",
    points: 14,
    isInjured: false,
};
console.log(
    `${player.name} (${player.position}, ${player.team}) has ${player.points} points.`,
);
player.points += 6;
player.byeWeek = 7;
console.log(player);
