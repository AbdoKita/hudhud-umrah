// The order is also the unlock order. Progress uses permanent IDs, never array positions.
const umrahWorld={
 id:'umrah',
 // Each quiz uses five statements. A false statement points at its corrective fact.
 quizzes:[[0,1,3,2,4],[6,5,3,4,2],[7,8,19,3,20],[10,9,7,8,4],[11,3,12,9,19],[14,13,4,9,3],[15,16,13,14,19],[18,17,15,16,4],[1,7,10,16,18]],
 corrections:{1:'facts0',3:'quiz19',6:'quiz19',8:'quiz20',10:'facts3',12:'facts4',14:'facts5',15:'facts6',17:'facts7'},
 levels:[
  {id:'ihram',steps:['clothes','intent','talbiya'],icon:'robe'},
  {id:'gate',steps:['approach','enter','arrival'],icon:'gate'},
  {id:'stone',steps:['stone','align','direction'],icon:'stone'},
  {id:'tawaf',steps:['tawaf','rounds'],icon:'kaaba'},
  {id:'zamzam',steps:['pray','water'],icon:'drop'},
  {id:'hajar',steps:['hajar'],icon:'hills'},
  {id:'sai',steps:['safa','sai'],icon:'feet'},
  {id:'trim',steps:['finish'],icon:'trim'},
  {id:'full',steps:[],icon:'kaaba'}
 ]
}
