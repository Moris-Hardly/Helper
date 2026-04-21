/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { FileSpreadsheet, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { db } from '../lib/firebase';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';

import { useLanguage } from '@/context/LanguageContext';

export function AdminDash() {
  const [search, setSearch] = useState('');
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { lang, t } = useLanguage();

  useEffect(() => {
    const q = query(collection(db, 'users'), orderBy('registeredAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const usersData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setUsers(usersData);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const filteredUsers = users.filter(u => 
    u.displayName?.toLowerCase().includes(search.toLowerCase()) || 
    u.email?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex-1 bg-background p-8 overflow-y-auto">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-black uppercase tracking-tighter mb-2 italic italic">{t('admin.title')}</h1>
            <p className="text-muted-foreground text-[10px] uppercase tracking-widest font-bold opacity-60">
              {lang === 'uk' ? 'Статистика реєстрацій та активності' : 'Registration statistics and activity'}
            </p>
          </div>
          <Button className="rounded-xl bg-green-600 hover:bg-green-700 shadow-lg shadow-green-600/20 px-8 h-12 uppercase tracking-widest font-bold text-[10px]">
            <FileSpreadsheet size={16} className="mr-2" />
            {lang === 'uk' ? 'Експорт в Excel' : 'Export to Excel'}
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
           <Card className="bg-card border-border/50 shadow-xl rounded-2xl p-6 border-2">
              <div className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground mb-4">{lang === 'uk' ? 'Всього користувачів' : 'Total Users'}</div>
              <div className="text-4xl font-black italic tracking-tighter text-primary">{users.length}</div>
           </Card>
           <Card className="bg-card border-border/50 shadow-xl rounded-2xl p-6 border-2">
              <div className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground mb-4">{lang === 'uk' ? 'Нові за сьогодні' : 'New Today'}</div>
              <div className="text-4xl font-black italic tracking-tighter text-blue-500">
                {users.filter(u => new Date(u.registeredAt?.toDate?.() || u.registeredAt).toDateString() === new Date().toDateString()).length}
              </div>
           </Card>
           <Card className="bg-card border-border/50 shadow-xl rounded-2xl p-6 border-2">
              <div className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground mb-4">{lang === 'uk' ? 'Активні сесії' : 'Active Sessions'}</div>
              <div className="text-4xl font-black italic tracking-tighter text-green-500">{users.length}</div>
           </Card>
        </div>

        <Card className="bg-card border-border/50 shadow-2xl rounded-3xl overflow-hidden border-2">
          <CardHeader className="p-8 border-b border-border/50 bg-muted/20">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <CardTitle className="text-xl font-black uppercase tracking-tight italic">
                {lang === 'uk' ? 'Список розробників (Учасники)' : 'Developers List (Participants)'}
              </CardTitle>
              <div className="relative w-full md:w-80">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
                <Input 
                  placeholder={lang === 'uk' ? "Пошук за ім'ям..." : "Search by name..."}
                  className="pl-12 rounded-xl bg-background border-border/50"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent border-border/50">
                  <TableHead className="px-8 py-4 font-bold uppercase tracking-widest text-[10px]">ID</TableHead>
                  <TableHead className="py-4 font-bold uppercase tracking-widest text-[10px]">{lang === 'uk' ? 'Ім\'я' : 'Name'}</TableHead>
                  <TableHead className="py-4 font-bold uppercase tracking-widest text-[10px]">Email</TableHead>
                  <TableHead className="py-4 font-bold uppercase tracking-widest text-[10px]">{lang === 'uk' ? 'Дата' : 'Date'}</TableHead>
                  <TableHead className="px-8 py-4 font-bold uppercase tracking-widest text-[10px] text-right">{lang === 'uk' ? 'Статус' : 'Status'}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.map((user) => (
                  <TableRow key={user.id} className="border-border/50 hover:bg-muted/30 transition-colors">
                    <TableCell className="px-8 font-mono text-[10px] opacity-50">#{user.id.substring(0,6)}</TableCell>
                    <TableCell className="font-bold">{user.displayName || (lang === 'uk' ? 'Без імені' : 'No Name')}</TableCell>
                    <TableCell className="text-muted-foreground">{user.email}</TableCell>
                    <TableCell className="text-muted-foreground text-xs">
                      {new Date(user.registeredAt?.toDate?.() || user.registeredAt).toLocaleDateString(lang === 'uk' ? 'uk-UA' : 'en-US')}
                    </TableCell>
                    <TableCell className="px-8 text-right">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest bg-green-500/10 text-green-500">
                        {user.role}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
