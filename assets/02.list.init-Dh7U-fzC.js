var e=`#include <iostream>
#include <vector>

int main() {
    // 3要素からなる配列と vector
    int A[] = {1, 2, 3};
    (void)A;
    std::vector<int> v1 = {1, 2, 3};
    std::vector<int> v2{1, 2, 3};

    // 再代入
    v2 = {4, 5, 6};
    return 0;
}
`;export{e as default};