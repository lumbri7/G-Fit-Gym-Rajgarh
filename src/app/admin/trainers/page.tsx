
"use client"

import React from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { useCollection, useMemoFirebase, useFirestore } from '@/firebase'
import { collection, doc } from 'firebase/firestore'
import { Button } from '@/components/ui/button'
import { Plus, UserRound, Star, Trash2, Edit2, ShieldCheck } from 'lucide-react'
import { Skeleton } from '@/components/ui/skeleton'
import { deleteDocumentNonBlocking, updateDocumentNonBlocking } from '@/firebase'
import Image from 'next/image'

export default function TrainersAdminPage() {
  const db = useFirestore()
  const trainersRef = useMemoFirebase(() => collection(db, 'trainers'), [db])
  const { data: trainers, isLoading } = useCollection(trainersRef)

  const toggleFeatured = (id: string, current: boolean) => {
    updateDocumentNonBlocking(doc(db, 'trainers', id), { isFeatured: !current })
  }

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to remove this trainer profile?")) {
      deleteDocumentNonBlocking(doc(db, 'trainers', id))
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold">Trainer Profiles</h1>
          <p className="text-muted-foreground">Manage the professionals leading your gym's programs.</p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" /> Add New Trainer
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {isLoading ? (
          [1,2,3].map(i => <Skeleton key={i} className="h-64 w-full rounded-xl" />)
        ) : trainers?.length === 0 ? (
          <div className="col-span-full p-12 text-center border-2 border-dashed rounded-3xl text-muted-foreground">
            <UserRound className="mx-auto h-12 w-12 opacity-20 mb-4" />
            <p>No trainers added yet.</p>
            <Button variant="link" className="mt-2">Create your first trainer profile</Button>
          </div>
        ) : (
          trainers?.map((trainer) => (
            <Card key={trainer.id} className="overflow-hidden border-none shadow-sm group">
              <div className="relative h-48 bg-muted">
                <Image 
                  src={trainer.profileImageUrl} 
                  alt={trainer.firstName} 
                  fill 
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-2 right-2 flex gap-1">
                  {trainer.isFeatured && (
                    <div className="bg-accent text-white p-1.5 rounded-full shadow-lg" title="Featured Trainer">
                      <Star className="h-4 w-4 fill-current" />
                    </div>
                  )}
                </div>
              </div>
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-xl">{trainer.firstName} {trainer.lastName}</CardTitle>
                    <CardDescription>{trainer.experienceYears} Years Experience</CardDescription>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className={cn(trainer.isFeatured ? "text-accent" : "text-muted-foreground")}
                    onClick={() => toggleFeatured(trainer.id, trainer.isFeatured)}
                    title="Toggle Featured"
                  >
                    <ShieldCheck className="h-5 w-5" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2 mb-4">
                  {trainer.specializations.map((spec, i) => (
                    <span key={i} className="text-[10px] uppercase font-bold tracking-wider bg-secondary px-2 py-0.5 rounded">
                      {spec}
                    </span>
                  ))}
                </div>
                <div className="flex gap-2 pt-2 border-t mt-4">
                  <Button variant="outline" size="sm" className="flex-1 gap-1">
                    <Edit2 className="h-3 w-3" /> Edit
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1 gap-1 text-destructive hover:text-destructive" onClick={() => handleDelete(trainer.id)}>
                    <Trash2 className="h-3 w-3" /> Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
