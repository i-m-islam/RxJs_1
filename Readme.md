Observable
Ya Promise ka Alternative hyn
Promises are used to handle asynchronous operations in JavaScript
Asynchronous operation wo hoty hyn jo response dany main kuch time laty hyn ha waha pr wait krty hyn. 
Jo Promise kr sakta ha wo sari cheezyn Observable kr sakta ha.
laken us k sath sath or b bohat sari cheezyn kr sakta ha Observable use krna batter ha. 

Observable vs Promise

Observable
can emit multiple values
const obs = new Observable((subscriber)=>{
  subscriber.next("data1")
  subscriber.next("data2")
  subscriber.next("data3")
})

Promise
emits one value at a time
const myPromise = new Promise((resolve, reject)=> {
  resolve('data 1')
})

Observable
Observable subscriptions are cancellable
obs.unsubscribe()
unsubscribe krny ka faiida ya ho ga hamary system main mmemmory leaks ni hon gy

Promise
Promises aren't

Observable
has operators to reduce efforts

promise
doesn't have operators

Observable
Lazy execution
const obs = new Observable((subscriber)=> {
  console.log("executed")
  subscriber.next("data 1")
})
is main hamyn tb tk console ni dikhy ga jb tk subscribe ni kron ga

Promise
not lazy
const myPromise = new Promise((resolve, reject) => {
  console.log("executed")
  resolve('data 1')
})
is main hamyn console dikh jy ga


rxjs ko ham ksi k sath b use kr sakty hyn react angular bs fark ya ha k angular k sath ya bydefault aat ha or react main install krnna parta ha


Observable asa insan ha jo data ko emit krta ha

Subscriber ya Observer ya asa insan ha jo observable ki trf sy emit ki hoi value koo consume krta ha. 

in k darmyan main pipe hoota ha. 

Observable ------> Pipe -------> Subscriber

Pipe ki madad sy ham emitted value ko change kr sakty hyn is main hamm logic likh sakty hyn like pipeline create kr sakty hyn jo v value emmit ho rhi ha wo is pipe sy hoty hoy jy g.


Observable main jb koi error ata ha to next value emit ni krta ha forn ruk jjata ha jasy complete k sath krta ha.


