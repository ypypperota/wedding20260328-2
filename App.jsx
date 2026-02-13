import React, { useState, useEffect } from 'react';
import { Heart, MapPin, Utensils, ExternalLink, ChevronDown, Loader2 } from 'lucide-react';

const App = () = {
  const [isRSVPed, setIsRSVPed] = useState(false);
  const [view, setView] = useState('invitation');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name1 '',
    name2 '',
    attendance '',
    questions '',
    allergies ''
  });

   設定済みのGASエンドポイント
  const GAS_ENDPOINT = httpsscript.google.commacrossAKfycbwkAaBw9lIBMnoYwhBpQrTJ3zz3sD9JjctJ5aTYp0-BcTDmyzKQJHnZk16VhKoglqgeexec; 

  useEffect(() = {
    window.scrollTo(0, 0);
  }, [view]);

  const images = {
    hero httpslh3.googleusercontent.compwAP1GczO_L-Lshg9AovT7z_e7oX_O769R7lR54Y8668pL0Sg186V70A98=w1600-no-v0, 
    story1 httpslh3.googleusercontent.compwAP1GczNsO-Lshg9AovT7z_e7oX_O769R7lR54Y8668pL0Sg186V70A99=w1000-no-v0, 
    shrine httpskazoku-wedding.jpjinjyawpwp-contentuploads2015035a9c8fb1adf6da9e371490249dbd8db31.jpg,
    tenki httpskyoto-tenki.comimgindex_p1_480.jpg
  };

  const handleInputChange = (e) = {
    const { name, value } = e.target;
    setFormData(prev = ({ ...prev, [name] value }));
  };

  const handleSubmit = async (e) = {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);

    try {
       GASへのデータ送信
      await fetch(GAS_ENDPOINT, {
        method 'POST',
        mode 'no-cors',  Google Apps ScriptへのPOST用設定
        headers { 'Content-Type' 'applicationjson' },
        body JSON.stringify(formData)
      });
      
       送信完了画面へ
      setIsRSVPed(true);
    } catch (error) {
      console.error(Submission error, error);
      alert(送信に失敗しました。時間をおいて再度お試しください。);
    } finally {
      setIsSubmitting(false);
    }
  };

  const yoshidaShrineUrl = httpsmaps.app.goo.gl1fB32CkjC54bsMjp6g_st=ic;
  const tenkiUrl = httpsmaps.app.goo.gl5tbxZJNmSg7RzCvp7g_st=ic;

  return (
    div className=min-h-screen bg-[#1c1c1b] text-[#efedea] selectionbg-[#c5b6a0]30 font-serif tracking-[0.1em] mdtracking-[0.18em] leading-relaxed break-words overflow-x-hidden transition-colors duration-1000
      { Navigation }
      nav className=fixed top-0 w-full z-50 flex justify-between items-center p-6 mdp-10 mix-blend-difference pointer-events-none
        div className=text-white text-[10px] mdtext-[11px] tracking-[0.5em] font-sans font-light opacity-90 uppercase italic
          Ao & Eijin
        div
        div className=text-white text-[10px] mdtext-[11px] tracking-[0.5em] font-sans font-light opacity-90 uppercase
          2026.03.28
        div
      nav

      {view === 'invitation'  (
        div className=animate-in fade-in duration-1000
          { Hero Section }
          section className=relative h-screen flex items-center justify-center overflow-hidden bg-[#2a2a29]
            img src={images.hero} alt=Main Visual className=absolute inset-0 w-full h-full object-cover opacity-60 scale-105 
            div className=absolute inset-0 bg-gradient-to-b from-black40 via-transparent to-[#1c1c1b] 
            div className=relative text-center px-6 space-y-12 animate-in slide-in-from-bottom-12 duration-1000
              div className=space-y-6
                p className=text-[10px] mdtext-xs tracking-[1em] text-white80 font-sans uppercase font-extralightThe Wedding ofp
                h1 className=text-6xl smtext-8xl mdtext-[11rem] font-extralight tracking-tighter text-white drop-shadow-2xl
                  Ao span className=text-3xl mdtext-5xl opacity-40 italic font-serif mx-2&span Eijin
                h1
                div className=h-px w-20 bg-gradient-to-r from-transparent via-[#dcd2c3]60 to-transparent mx-auto my-8 
                p className=text-xs mdtext-lg tracking-[0.5em] text-white font-sans uppercase font-light2026.03.28p
              div
            div
            div className=absolute bottom-10 left-12 -translate-x-12 animate-bounce opacity-40
              ChevronDown size={24} strokeWidth={1} 
            div
          section

          { Message Section }
          section className=max-w-7xl mx-auto px-6 py-32 grid lggrid-cols-2 gap-16 items-center border-b border-white[0.03]
            div className=space-y-14 text-center lgtext-left
              h2 className=text-xs tracking-[1.2em] text-[#dcd2c3] font-sans uppercase font-lightご挨拶h2
              div className=space-y-12 text-[16px] mdtext-[19px] font-light leading-[3] text-[#efedea]
                p早春の候 皆様におかれましてはbr 益々ご清祥のこととお慶び申し上げますp
                pこの度 私たちは結婚の誓いをbr 交わす運びとなりましたp
                p京都の歴史ある静寂の中でbr 大切な皆様に見守られながらbr 新しい人生の歩みを始めたいと存じますp
              div
              div className=pt-16 space-y-10 text-3xl mdtext-5xl tracking-[0.4em] flex justify-center lgjustify-start items-center gap-10 text-white font-extralight
                span亜央spanspan className=w-10 h-px bg-[#dcd2c3]20 span瑛仁span
              div
            div
            div className=relative aspect-[45] overflow-hidden bg-[#242423]
               img src={images.story1} className=w-full h-full object-cover alt=Story 
            div
          section

          { Details Section }
          section className=bg-[#1c1c1b] py-32 px-6
            div className=max-w-6xl mx-auto space-y-32
              div className=grid lggrid-cols-2 gap-16 items-center
                img src={images.shrine} className=aspect-[32] object-cover rounded-sm grayscale-[20%] alt=Shrine 
                div className=space-y-8 text-center lgtext-left
                  div className=flex flex-col items-center lgitems-start gap-4 text-[#dcd2c3]
                    MapPin size={24} strokeWidth={1} 
                    span className=text-[11px] tracking-[0.8em] font-sans挙式span
                  div
                  h3 className=text-4xl mdtext-5xl font-extralight tracking-[0.2em] text-white吉田神社h3
                  p className=text-xs text-[#aaa]京都市左京区吉田神楽岡町三十p
                  a href={yoshidaShrineUrl} target=_blank rel=noopener noreferrer className=inline-flex items-center gap-4 text-[10px] tracking-[0.4em] border border-[#dcd2c3]30 px-12 py-5 text-[#dcd2c3] hoverbg-[#dcd2c3] hovertext-[#1c1c1b] transition-all
                    地図を確認する ExternalLink size={14} 
                  a
                div
              div

              div className=grid lggrid-cols-2 gap-16 items-center
                div className=space-y-8 text-center lgtext-left order-2 lgorder-1
                  div className=flex flex-col items-center lgitems-start gap-4 text-[#dcd2c3]
                    Utensils size={24} strokeWidth={1} 
                    span className=text-[11px] tracking-[0.8em] font-sans披露宴span
                  div
                  h3 className=text-4xl mdtext-5xl font-extralight tracking-[0.2em] text-white天ぷら料理「天喜」h3
                  p className=text-xs text-[#aaa]京都市上京区千本今出川上ル上善寺町百六十四p
                  a href={tenkiUrl} target=_blank rel=noopener noreferrer className=inline-flex items-center gap-4 text-[10px] tracking-[0.4em] border border-[#dcd2c3]30 px-12 py-5 text-[#dcd2c3] hoverbg-[#dcd2c3] hovertext-[#1c1c1b] transition-all
                    地図を確認する ExternalLink size={14} 
                  a
                div
                img src={images.tenki} className=aspect-[32] object-cover rounded-sm grayscale-[20%] order-1 lgorder-2 alt=Restaurant 
              div
            div
          section

          { RSVP Button }
          section className=py-48 bg-[#1c1c1b] border-t border-white[0.03] text-center
            div className=max-w-5xl mx-auto px-6 space-y-16
              h4 className=text-3xl mdtext-4xl font-extralight tracking-[0.3em] text-whiteご出席のご回答h4
              button onClick={() = setView('rsvp')} className=group relative w-full max-w-md mx-auto py-8 border border-[#dcd2c3] text-[#dcd2c3] text-[11px] tracking-[1.2em] font-sans uppercase overflow-hidden
                div className=absolute inset-0 bg-[#dcd2c3] translate-y-full group-hovertranslate-y-0 transition-transform duration-500 
                span className=relative z-10 font-bold回答フォームを開くspan
              button
            div
          section
        div
      )  (
         RSVP Form View 
        div className=min-h-screen bg-[#1c1c1b] flex items-center justify-center p-4 relative overflow-y-auto
          button onClick={() = setView('invitation')} className=fixed top-10 left-12 -translate-x-12 text-[10px] tracking-[0.6em] text-[#888] z-50 uppercase font-sans bg-[#1c1c1b]80 px-6 py-2 rounded-full border border-white5← 戻るbutton

          div className=w-full max-w-2xl bg-[#242423] p-8 mdp-24 border border-white5 shadow-2xl my-24 animate-in zoom-in-95 duration-500
            {!isRSVPed  (
              form onSubmit={handleSubmit} className=space-y-16
                div className=text-center space-y-6
                  h3 className=text-3xl mdtext-4xl font-extralight text-white tracking-[0.4em]ご出欠確認h3
                  div className=h-px w-14 bg-[#dcd2c3]40 mx-auto 
                div
                
                div className=space-y-12
                  div className=space-y-5
                    label className=text-[10px] tracking-[0.4em] text-[#dcd2c3] font-sans uppercaseご芳名（お一人目）label
                    input name=name1 value={formData.name1} onChange={handleInputChange} type=text className=w-full bg-transparent border-b border-white10 py-5 text-xl outline-none text-white focusborder-[#dcd2c3] transition-colors required 
                  div

                  div className=space-y-5
                    label className=text-[10px] tracking-[0.4em] text-[#dcd2c3] font-sans uppercaseご芳名（お二人目）label
                    input name=name2 value={formData.name2} onChange={handleInputChange} type=text className=w-full bg-transparent border-b border-white10 py-5 text-xl outline-none text-white focusborder-[#dcd2c3] transition-colors 
                  div

                  div className=space-y-8
                    label className=text-[10px] tracking-[0.4em] text-[#dcd2c3] font-sans uppercaseご出欠label
                    div className=flex gap-12
                      label className=flex items-center gap-4 cursor-pointer group
                        input type=radio name=attendance value=出席 onChange={handleInputChange} required className=accent-[#dcd2c3] w-5 h-5 
                        span className=text-white font-sans group-hovertext-[#dcd2c3] transition-colorsご出席span
                      label
                      label className=flex items-center gap-4 cursor-pointer group
                        input type=radio name=attendance value=欠席 onChange={handleInputChange} className=accent-[#dcd2c3] w-5 h-5 
                        span className=text-white font-sans group-hovertext-[#dcd2c3] transition-colorsご欠席span
                      label
                    div
                  div

                  div className=space-y-5
                    label className=text-[10px] tracking-[0.4em] text-[#dcd2c3] font-sans uppercaseご質問等label
                    textarea name=questions value={formData.questions} onChange={handleInputChange} className=w-full bg-transparent border border-white10 p-5 outline-none text-white focusborder-[#dcd2c3] min-h-[100px] resize-none placeholder=メッセージやご不明点があればご記入くださいtextarea
                  div

                  div className=space-y-5
                    label className=text-[10px] tracking-[0.4em] text-[#dcd2c3] font-sans uppercaseアレルギー等label
                    textarea name=allergies value={formData.allergies} onChange={handleInputChange} className=w-full bg-transparent border border-white10 p-5 outline-none text-white focusborder-[#dcd2c3] min-h-[100px] resize-none placeholder=お召し上がりになれない食材があればご記入くださいtextarea
                  div

                  button 
                    type=submit 
                    disabled={isSubmitting}
                    className=group relative w-full bg-[#dcd2c3] text-[#1c1c1b] py-8 text-[11px] tracking-[1.2em] font-sans font-bold uppercase overflow-hidden flex items-center justify-center transition-all disabledopacity-50
                  
                    {isSubmitting  Loader2 className=animate-spin size={20}   span className=relative z-10回答を送信するspan}
                  button
                div
              form
            )  (
              div className=text-center py-20 space-y-16 animate-in fade-in duration-1000
                Heart size={56} className=mx-auto text-[#dcd2c3] opacity-60 strokeWidth={0.5} 
                div className=space-y-6
                  h4 className=text-3xl font-extralight text-white tracking-[0.4em] italicThank youh4
                  p className=text-[#aaa] text-sm tracking-widest font-sans px-4 leading-loose回答を受け付けました。当日お会いできるのを楽しみにしております。p
                div
                button onClick={() = setView('invitation')} className=text-[11px] tracking-[0.6em] text-[#dcd2c3] border-b border-[#dcd2c3]30 pb-2 uppercase font-sans hovertext-white hoverborder-white transition-all招待状へ戻るbutton
              div
            )}
          div
        div
      )}
    div
  );
};

export default App;