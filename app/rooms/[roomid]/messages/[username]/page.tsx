import { ChatContent } from "./chat-content"

type PageProps = {
  params: {
    username: string
    roomid: string
  }
}

async function getData(username: string) {
  // This simulates fetching data asynchronously
  await new Promise(resolve => setTimeout(resolve, 0))
  return { username }
}

export default async function ChatPage({ params }: PageProps) {
  const data = await getData(params.username)
  return <ChatContent username={data.username} />
}
