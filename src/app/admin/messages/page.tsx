
"use client"

import React from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { useCollection, useMemoFirebase, useFirestore } from '@/firebase'
import { collection, doc, updateDoc, deleteDoc } from 'firebase/firestore'
import { MessageSquare, Trash2, CheckCircle, Clock, Mail } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { updateDocumentNonBlocking, deleteDocumentNonBlocking } from '@/firebase'

export default function MessagesAdminPage() {
  const db = useFirestore()
  const messagesRef = useMemoFirebase(() => collection(db, 'contact_messages'), [db])
  const { data: messages, isLoading } = useCollection(messagesRef)

  const sortedMessages = React.useMemo(() => {
    if (!messages) return []
    return [...messages].sort((a, b) => new Date(b.submissionDate).getTime() - new Date(a.submissionDate).getTime())
  }, [messages])

  const markAsRead = (id: string) => {
    updateDocumentNonBlocking(doc(db, 'contact_messages', id), { isRead: true })
  }

  const handleDelete = (id: string) => {
    if (confirm("Delete this message?")) {
      deleteDocumentNonBlocking(doc(db, 'contact_messages', id))
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-headline font-bold">Contact Messages</h1>
        <p className="text-muted-foreground">Manage inquiries from potential members and partners.</p>
      </div>

      <div className="grid gap-4">
        {isLoading ? (
          [1,2,3].map(i => <Skeleton key={i} className="h-32 w-full" />)
        ) : sortedMessages.length === 0 ? (
          <Card className="p-12 text-center text-muted-foreground">
            <MessageSquare className="mx-auto h-12 w-12 opacity-20 mb-4" />
            <p>No messages received yet.</p>
          </Card>
        ) : (
          sortedMessages.map((msg) => (
            <Card key={msg.id} className={cn(
              "border-none shadow-sm transition-all",
              !msg.isRead ? "border-l-4 border-l-primary" : "opacity-75"
            )}>
              <CardHeader className="flex flex-row items-start justify-between pb-2">
                <div className="space-y-1">
                  <CardTitle className="text-lg">{msg.subject}</CardTitle>
                  <CardDescription className="flex items-center gap-2">
                    <span className="font-bold text-foreground">{msg.name}</span>
                    <span className="text-muted-foreground">&lt;{msg.email}&gt;</span>
                  </CardDescription>
                </div>
                <div className="flex gap-2">
                  {!msg.isRead && (
                    <Button size="icon" variant="ghost" onClick={() => markAsRead(msg.id)} title="Mark as Read">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                    </Button>
                  )}
                  <Button size="icon" variant="ghost" onClick={() => handleDelete(msg.id)} title="Delete Message">
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.message}</p>
                <div className="flex items-center justify-between mt-4 pt-4 border-t text-[10px] text-muted-foreground uppercase tracking-widest">
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {new Date(msg.submissionDate).toLocaleString()}
                  </div>
                  <div className="flex items-center gap-1">
                    <Mail className="h-3 w-3" />
                    <a href={`mailto:${msg.email}`} className="hover:text-primary transition-colors">Reply via Email</a>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
