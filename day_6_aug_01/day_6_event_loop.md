# Event loop

-javascript Event Loop allows to perform asynchronous operations even though it is single threaded.

CallStack: maintains the execution contexts, executes them in LIFO Order
A callstack can have multiple functions inside it and execute them in LIFO order.

Note: Regaular/normal functions are added to callStack directly, but callback/async functions are not added to callstack directly, they have to wait

Functions waiting in the below queues are executed only after normal functions are executed
MicroTask Queue : promise callback, async , process.nexttick()
MacroTask Queue : setTimeout, setInterval

EventLoop : 

Keeps checking callstack, once callstack is free, assignes functions from queue to execute.
It is a mediator between callstack and queue. Once all the normal functions are executed in the call stack, event loop brings at first the functions from microtask queue to callstack and then it brings macrotask queue to callstack queue.

![alt text](event_loop.gif)

https://www.jsv9000.app/
