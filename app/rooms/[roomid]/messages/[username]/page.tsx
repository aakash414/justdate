import { ChatContent } from "./chat-content"

type Props = {
  params: Promise<{
    username: string
    roomid: string
  }>
}

export default async function ChatPage(props: Props) {
  const [{ username }] = await Promise.all([
    props.params
  ])
  return <ChatContent username={username} />
}
