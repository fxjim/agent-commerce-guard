// Intentionally incomplete checkout example. No real payments or stores.
export function makeExample(useBuyerRequest=false){
  const seen=new Set();
  return async function checkout({intent,requestId,readQuote,decide,payment,order}){
    const key=useBuyerRequest ? requestId : intent.orderId;
    if(seen.has(key))return 'blocked';
    seen.add(key);
    function ok(){
      const q=JSON.parse(readQuote());
      return q.amountCents===intent.amountCents&&q.frequency==='once';
    }
    if(!ok()||!decide('money')||!ok()||!decide('release')||!ok())return 'blocked';
    try{payment();order();return 'recorded'}catch{return 'unknown'}
  };
}
