var e=`#include <iostream>
using namespace std; 

template<class SuperLongTemplateTypeName> 
void myswap(SuperLongTemplateTypeName & a, SuperLongTemplateTypeName & b) {
    SuperLongTemplateTypeName t = a;
    a = b; b = t;
}

int main() {
    int i = 1;
    int j = 2;
    myswap(i, j);
    cout << i << ", " << j << endl;

    return 0;
}`;export{e as default};