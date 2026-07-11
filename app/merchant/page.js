"use client"
import AppCampaignSlider from '@/components/AppCampaignSlider';
import Collabrarors from '@/components/Collabrarors';
import FAQSectionOwner from '@/components/FAQSectionOwner';
import Footer from '@/components/Footer';
import { MerchantApp } from '@/components/MerchantApp';
import MerchantAppDownload from '@/components/MerchantAppDownload';
import MerchantCTA from '@/components/MerchantCTA';
import MerchantNavbar from '@/components/MerchantNavbar';
import OverlappingSlider from '@/components/OverlappingSlider';
import React from 'react';




export default function Ark8OverlappingScroll() {
    return (
        <>
        <MerchantNavbar/>
            <AppCampaignSlider/>
            <MerchantCTA/>
            <OverlappingSlider/>
            {/* <Collabrarors/> */}
            <MerchantAppDownload/>
            <FAQSectionOwner/>
            <Footer/> 
        </>
    );0
    
}