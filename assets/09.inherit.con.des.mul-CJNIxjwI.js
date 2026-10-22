var e=`#include <iostream>
using namespace std;

class B1 {
  public:
     B1() { cout << "Constructor (B1)\\n"; }
    ~B1() { cout << "Destructor (B1)\\n"; }
};
class B2 {
  public:
     B2() { cout << "Constructor (B2)\\n"; }
    ~B2() { cout << "Destructor (B2)\\n"; }
};
class B3 : public B1, public B2 {
  public:
     B3() { cout << "Constructor (B3)\\n"; }
    ~B3() { cout << "Destructor (B3)\\n"; }
};

int main() {
    B3 obj;
    return 0;
}`;export{e as default};