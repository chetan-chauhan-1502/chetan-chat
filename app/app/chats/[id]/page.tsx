import { ChatsView } from "@/components/chats-view"
export default function Page({ params }: { params: { id: string } }) { return <ChatsView id={Number(params.id)} /> }
