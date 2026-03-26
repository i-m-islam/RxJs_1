import { Component, ElementRef, ViewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import {
  ConnectableObservable,
  debounceTime,
  delay,
  filter,
  fromEvent,
  map,
  multicast,
  Observable,
  share,
  shareReplay,
  Subject,
  Subscription,
  switchMap,
  tap,
} from 'rxjs';
import { ajax } from 'rxjs/ajax';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'my-rxjs-app';
  users: any = [];
  // ViewChild 1 decorator ha us main ham refrence variable ka name use kryn gy phr brickets k bar us pory tamplate ko kis variable main store krna chahtty hyn us ka name ho ga. wo same b ho sakta ha different b or phr us k aagy us ki Type d ha wo kya ha, is k sath question mark is lyiieia lgaya ha k is ko initilize ni kya ha Property 'search' has no initializer and is not definitely assigned in the constructor. or static true property is lyiea d ha k hamm is ko ngoninit k anddar use kr rhy hyn.
  @ViewChild('search', { static: true }) search?: ElementRef<HTMLInputElement>;

  typeAheadSub?: Subscription;

  ngOnInit() {
    // jb haara component ready ho jata ha ya automatically call ho jata ha.
    // Observable
    // wo insan ha jo data emit krta ha

    // // ab last part k lyea ham yha pa subject bnaty hyn
    const subject = new Subject<string>()


    

    const pizzaObservable = new Observable<{name: string, veg: boolean, size: string}>((subscriber) => {
      console.log("Inside Observable")
      subscriber.next({ name: 'Farm Hours', veg: true, size: 'small' });
      // subscriber.next({ name: 'Margherita', veg: true, size: 'large' });
      // subscriber.next({ name: 'Barbecue chicken', veg: false, size: 'medium' });

      subscriber.complete();
      // complete hony k bad kuch b ni dikhy ga like next line ni call ho g
      subscriber.next({ name: 'Farm Hours', veg: true, size: "medium" });

      // yha pr b pipe method ka use kr sakty hyn or neachy subscribe or pizzaObservable k drmyan mmibn b use kr sakty hyn. yha lganny ka faiida ha k isy hamm reuse kr sakty hyn
    }).pipe(
      // 3️⃣ tap operator value ko modify ni krta ha.
      // agr koi value log krni ha debug krni ha jo value emit ho rhi ha wo modify ni ho g us value k satth koi api call krnnni ha hamm modify kr sakty hyn but is ka purpose khtm ho jjy ga map or filter ka purpose khtm ho jy ga bs is main kuch asa krna ha jis mman value modify na ho.

      tap((pizza) => {
        console.log("Inside Pipe")
        // console.log("Log from pipe: ", pizza)
        // if (pizza.size == 'large') {
        //   throw new Error('Large size pizza are not available');
        // }
      }),

      // 2️⃣ ab ham apna operator use kryn gy filter
      // ya sari values sy filter krty hyn
      filter((pizza) => pizza.veg == true),

      // 1️⃣ // ab ham apna phla operator use kryn gy "map"
      // map yha pr same he work kry ga jasy JS main krta ha k koi value main iterate kry ga or new value ya array return kry ga.
      map((pizza) => {
        return pizza.name;
      }),
      // Yha pr ham cold operator ko hot operator main change kr rhy hyn, shareReplay ka use kr k jo k 1 operator ha. Ab jitni bar b subscribe hoo ga wo bar bar pipe main or observable main ni ay ga.
      // shareReplay()

      // or ab agr ham subject use kr rhy hyn to shareReplay k jga pr share operator use krna ho ga. share({ connector: () => subject }) multicast deprecate ho gya ha isi lyea share ka use kya ha. 

      multicast(subject)
      // share({ connector: () => subject })

    ) as ConnectableObservable<string>

    // subscriber || observer
    // wo insan jo data ko consume krta ha jo observable ki trf sy emitt kya gya ha ya send kya gya ha

    // Jb tk main is pizzaObservable ko subscribe he ni kron ga mara instance create he ni ho ga

    pizzaObservable.subscribe(
      //   {
      //   next: (value)=> {
      //     console.log(value)
      //   },
      //   error: (error) => {
      //     console.log("Hello Error", error.message)
      //   },
      //   complete: ()=> {
      //     console.log("I'm done")
      //   }
      // }
      // subscriber main ham object ki bjy direct functions b pass kr sakty hyn. like this.

      (value) => {
        console.log(value);
      },
      (error) => {
        console.log('Hello Error', error.message);
      },
      () => {
        console.log("I'm done");
      },
    );

    // ab ham ny 2 dafa subscribe kya ha jo or ya 2 bar he print ho ga jo observable ham bnaty hyn un ka type hota ha unicast observable ya cold observable is main ya hota ha hr subscriber k pass alag alag data ata ha means alag alag pipe sy guzarta ha ham chahy hyn k ddatta share ho to like 1 he dga pipe sy guzry or multiiiple subscriber ko mill jy. unicast main sary process again sy hoty hyn but multicast main sary process again sy ni hoooty hyn multicast ya hot subscriber main emitted value sabi subscriiber k sath share ho jati ha. to ham apny unicast observable ko multicast observable main change kr sakty hyn agr requiredd ho to. is k lyea ham 1 operator ka use kryn gy jiss ka namm ha shareReplay is ko ham pipe main use kryn gy

    pizzaObservable.subscribe((value) => {
        console.log(value);
      },
      (error) => {
        console.log('Hello Error', error.message);
      },
      () => {
        console.log("I'm done");
      },
    );

    pizzaObservable.connect()

    // ham subject operator ka use b kr sakty hot observable bnany k lyea. uper waly subscriiiber comment kr rha hon ta k console man kuch or print na ho or ya subject mmain phly subscribe krna parta ha phr emit krna prta ha. 


    // const subject = new Subject<number>()

    // // yha pr subscribe kr rhy hyn. 
    // subject.subscribe((value)=> {
    //   console.log('Subscriber 1', value)
    // })
    // subject.subscribe((value)=> {
    //   console.log('Subscriber 2', value)
    // })

    // // yha pr value emiiit ho rhi hyn
    // subject.next(1)
    // subject.next(2)


    // ab ham using subject cold observable ko hot observable main convert kryn gy. 










    // Ab phly ham ny khud ka Observable bnaya ab ham builtin methodd use kryn gy jo observable create kr k da ga

    // fromEvent basically 1 mmethod ha builtin jo or ha jo htmml main input bnaya ha us text pr kuch b type kryn gy us ko basically yha pr listen kr rhy hyn. jb b kuch is pr type kron ga fromEvent is ko 1 observable main change kr da ga. ham ny dom element ko uthaya or us ki value ko get kr lya.

    // ab yha pr map ki bjy switchMap operator is lyiea use kya ha k wo switchMap har new value aane par purani Observable ko cancel kar deta hai aur sirf latest wali ko run karta hai. ob map operator sabi ki subscription ko wasy he rakhta ha ksi ko cancel ni krta ha. ab yaha pr switchMap main 1 or issue ha k jo jo mmany apni innput field main type kya tha sb k lyea api call to ki ha but un ko cancel kr dya ha. main chahta hon k wo api call he na kry to is k lyea debounce ka use kryn gy. na k api call krny k bad us ko cancel kr rhy hyn. switch map sy ya to hoa hamyn sirf last wali ka responses mila ha. but apii to call hoi hyn na.
    const searchObs = fromEvent(this.search!.nativeElement, 'input').pipe(
      // delay(1000), // agr man delay ka use krta to mary hr character k lyea api call to hoti but 1 seconds k delay sy hoti to is ki jgah pr ham debounce use kryn gy. iis ko ham typeAhead khty hyn.
      debounceTime(1000),
      filter((e: any) => e.target.value != ''),
      switchMap((e: any) => {
        return ajax(`https://api.github.com/search/users?q=${e.target.value}`);
      }),
      map((ajaxResponse: any) => ajaxResponse.response.items),
    );

    // this.typeAheadSub = searchObs.subscribe((value: any) => {
    //   console.log(value);
    //   this.users = value;
    // });
    // jis observable ko ham ny subscribe kya ha us ko unsubscribe b krna ha ni to wo jb component destroy ho jata ha to ya memory main jjgah laii rakhta ha jis sy memory leaks k issue aaty hyn.
    // angular main 1 life cycle hook ha lifecycle method ha jo autommatically call ho jata ha jb ya component screen pr ni dikhta ha.
  }

  ngOnDestroy() {
    if (this.typeAheadSub) {
      this.typeAheadSub?.unsubscribe();
    }
  }
}
