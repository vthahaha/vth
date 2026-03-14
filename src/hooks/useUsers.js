import { useQuery } from "@tanstack/react-query"
import { getUsers } from "../api/axiosClient"

export const useUsers = () => {
  return useQuery({
    queryKey: ["users"],
    queryFn: getUsers
  })
}
