"use client"
import {useGetUserById} from "@/hooks/user-hook";

export default function Match() {

    const {data} = useGetUserById("021203e2-304f-4518-a4e0-09d3939b6e03");

    console.log({data})

  return (
    <div className={"text-red-800"}>
        rooms
    </div>
  );
}
