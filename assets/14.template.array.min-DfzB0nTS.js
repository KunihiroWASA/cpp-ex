var e=`
#include <iostream>
using namespace std;

template <class X>
X arrayMin(X ary[], int len) {
    X m = ary[0];
    for (int i = 1; i < len; i++) {
        if (m > ary[i]) {
            m = ary[i];
        }
    }
    return m;
}

int main() {
    int ary1[] = {3, 1, 4, 1, 9};
    double ary2[] = {3.1, 4, 1.59, 26.35, 8.9, 7.93};

    cout << arrayMin(ary1, 5) << endl;
    cout << arrayMin(ary2, 6) << endl;
    return 0;
}`;export{e as default};