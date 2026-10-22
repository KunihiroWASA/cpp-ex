var e=`#include <iostream>
using namespace std;

class myclass {
    int a;

  public:
    myclass(int n) {
        this->a = n;
    }
    int get_a() {
        return this->a;
    }
};

int main() {
    myclass MC(42);

    cout << MC.get_a() << endl;

    return 0;
}
`;export{e as default};