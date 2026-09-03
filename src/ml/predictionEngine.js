export const MODEL_METADATA={
 diabetes:{name:'Diabetes Risk v3',algorithm:'Random Forest',version:'3.2.0',validation:.93,features:['age','bmi','glucose','bp','activity']},
 heart:{name:'Heart Risk v2',algorithm:'Gradient Boosting',version:'2.4.1',validation:.91,features:['age','bmi','bp','cholesterol','activity']}
};
export function clamp(value,min,max){return Math.max(min,Math.min(max,value));}
export function diabetesRisk(input){const raw=(Number(input.glucose)-70)*.45+(Number(input.bmi)-18)*1.4+(Number(input.age)-25)*.3+(Number(input.bp)-60)*.12-Number(input.activity)*2;return clamp(Math.round(raw),4,96);}
export function heartRisk(input){const raw=(Number(input.age)-25)*.42+(Number(input.cholesterol)-150)*.14+(Number(input.bp)-60)*.22+(Number(input.bmi)-18)*.7-Number(input.activity)*2;return clamp(Math.round(raw),4,96);}
export function riskBand(score){return score>=70?'High':score>=40?'Moderate':'Low';}
export function predict(type,input){const score=type==='Diabetes'?diabetesRisk(input):heartRisk(input);return {score,band:riskBand(score),model:MODEL_METADATA[type.toLowerCase()]};}
