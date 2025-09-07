interface FictionItem {
    id : number;
    title : string
    rating : number
    poster : string
}

interface TrendingFiction {
    movies : FictionItem[]
    games : FictionItem[]
    anime : FictionItem[]
}

type FictionType = 'movies' | 'games' | 'anime'

const TrendingSection = () => {
  return (
    <div></div>
  )
}
export default TrendingSection