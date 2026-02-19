import { gql } from "@apollo/client";

export const LAUNCHES_ALL_QUERY = gql`
  query LaunchesAll($limit: Int!, $offset: Int!) {
    launches(limit: $limit, offset: $offset) {
      id
      mission_name
      launch_date_local
      upcoming
      rocket {
        rocket_name
      }
      links {
        mission_patch_small
      }
    }
  }
`;


export const LAUNCH_DETAILS_QUERY = gql`
  query Launch($id: ID!) {
    launch(id: $id) {
      id
      mission_name
      details
      rocket {
        rocket_name
      }
      links {
        flickr_images
        video_link
        wikipedia
        article_link
        mission_patch
      }
    }
  }
`;
