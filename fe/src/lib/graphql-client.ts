import { GraphQLClient } from "graphql-request";
import { BaseDomain } from "../config/BaseConfig";

export const graphQLClient = new GraphQLClient(BaseDomain)