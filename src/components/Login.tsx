/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { GraduationCap, LogIn } from 'lucide-react';
import { signInWithGoogle, db } from '../lib/firebase';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '@/context/LanguageContext';

export function Login() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { lang, t } = useLanguage();

  const handleLogin = async () => {
    setLoading(true);
    try {
      const user = await signInWithGoogle();
      if (user) {
        // Save/Update user in Firestore
        await setDoc(doc(db, 'users', user.uid), {
          displayName: user.displayName,
          email: user.email,
          photoURL: user.photoURL,
          lastActive: serverTimestamp(),
          registeredAt: serverTimestamp(),
          role: 'student' // Default role
        }, { merge: true });
        
        navigate('/');
      }
    } catch (error) {
      console.error("Login failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center p-6 bg-background">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <Card className="w-full max-w-md border-border/50 shadow-2xl rounded-3xl overflow-hidden border-2">
          <CardHeader className="text-center pt-12 pb-8 bg-primary/5 border-b border-border/50">
            <div className="bg-primary text-primary-foreground p-3 rounded-2xl w-fit mx-auto mb-6 shadow-xl shadow-primary/20">
              <GraduationCap size={40} />
            </div>
            <CardTitle className="text-3xl font-black uppercase tracking-tighter italic">
              {lang === 'uk' ? 'Вхід у Світограй' : 'Login to LightPlay'}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8 space-y-6">
            <p className="text-center text-muted-foreground text-xs uppercase tracking-widest font-bold opacity-70 leading-relaxed">
              {lang === 'uk' 
                ? 'Приєднуйся до тисяч студентів, які вже змінюють своє майбутнє сьогодні.' 
                : 'Join thousands of students who are already changing their future today.'}
            </p>
            <Button 
              onClick={handleLogin} 
              disabled={loading}
              className="w-full h-14 rounded-2xl bg-primary text-lg font-black uppercase tracking-tighter italic shadow-lg shadow-primary/20"
            >
              <LogIn className="mr-3 h-5 w-5" />
              {loading ? (lang === 'uk' ? 'Завантаження...' : 'Loading...') : (lang === 'uk' ? 'Увійти з Google' : 'Login with Google')}
            </Button>
            <div className="text-[10px] text-center text-muted-foreground uppercase tracking-widest opacity-40 font-bold">
              {lang === 'uk' 
                ? 'На вашу пошту legdanilo290@gmail.com буде надіслано підтвердження (імітація)' 
                : 'A confirmation (simulated) will be sent to legdanilo290@gmail.com'}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
