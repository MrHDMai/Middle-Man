"use client"; 
import React from 'react'
import Services from '@/components/services/services';
import Layout from './layout';
import UrlScanner from '@/components/services/servicesbtn';
export default function ServicePage ()  {
  return (
    <div>
      <Layout>
      <Services />
      </Layout>
    </div>
  )
}

