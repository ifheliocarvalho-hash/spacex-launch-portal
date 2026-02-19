import { ApolloClient, InMemoryCache, HttpLink } from "@apollo/client";

export function makeApolloClient(): ApolloClient {
  return new ApolloClient({
    link: new HttpLink({
      uri: "https://spacex-production.up.railway.app/graphql",
    }),
    cache: new InMemoryCache(),
  });
}
